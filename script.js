        // Třída pro správu převodníku měn
        class CurrencyConverter {
            constructor() {
                // Inicializace DOM elementů
                this.form = document.getElementById('currencyForm');
                this.amountInput = document.getElementById('amount');
                this.fromCurrency = document.getElementById('fromCurrency');
                this.toCurrency = document.getElementById('toCurrency');
                this.resultDiv = document.getElementById('result');
                this.errorDiv = document.getElementById('error');
                this.exchangeRateInfoDiv = document.getElementById('exchangeRateInfo');
                this.buttonText = document.getElementById('buttonText');
                
                // Připojení event listeneru pro odeslání formuláře
                this.setupEventListeners();
                
                // Simulované směnné kurzy (v reálné aplikaci by se získávaly z API)
                this.exchangeRates = {
                    CZK: {
                        EUR: 0.041,
                        USD: 0.044,
                        GBP: 0.035,
                        JPY: 6.85,
                        CHF: 0.039,
                        PLN: 0.18,
                        HUF: 15.2
                    },
                    EUR: {
                        CZK: 24.5,
                        USD: 1.08,
                        GBP: 0.86,
                        JPY: 168.5,
                        CHF: 0.95,
                        PLN: 4.32,
                        HUF: 395.8
                    },
                    USD: {
                        CZK: 22.8,
                        EUR: 0.93,
                        GBP: 0.79,
                        JPY: 155.2,
                        CHF: 0.88,
                        PLN: 4.02,
                        HUF: 367.5
                    },
                    GBP: {
                        CZK: 28.9,
                        EUR: 1.16,
                        USD: 1.27,
                        JPY: 196.8,
                        CHF: 1.11,
                        PLN: 5.09,
                        HUF: 466.2
                    },
                    JPY: {
                        CZK: 0.146,
                        EUR: 0.0059,
                        USD: 0.0064,
                        GBP: 0.0051,
                        CHF: 0.0056,
                        PLN: 0.026,
                        HUF: 2.37
                    },
                    CHF: {
                        CZK: 25.8,
                        EUR: 1.05,
                        USD: 1.14,
                        GBP: 0.90,
                        JPY: 177.6,
                        PLN: 4.58,
                        HUF: 417.2
                    },
                    PLN: {
                        CZK: 5.63,
                        EUR: 0.23,
                        USD: 0.25,
                        GBP: 0.20,
                        JPY: 38.6,
                        CHF: 0.22,
                        HUF: 91.1
                    },
                    HUF: {
                        CZK: 0.066,
                        EUR: 0.0025,
                        USD: 0.0027,
                        GBP: 0.0021,
                        JPY: 0.42,
                        CHF: 0.0024,
                        PLN: 0.011
                    }
                };
            }

            // Nastavení event listenerů
            setupEventListeners() {
                this.form.addEventListener('submit', (e) => this.handleSubmit(e));
                
                // Automatické skrytí chybových zpráv při změně vstupu
                this.amountInput.addEventListener('input', () => this.hideMessages());
                this.fromCurrency.addEventListener('change', () => this.hideMessages());
                this.toCurrency.addEventListener('change', () => this.hideMessages());
            }

            // Zpracování odeslání formuláře
            async handleSubmit(event) {
                event.preventDefault(); // Zabránění standardnímu odeslání formuláře
                
                try {
                    // Validace vstupních dat
                    if (!this.validateInputs()) {
                        return;
                    }

                    // Zobrazení loading stavu
                    this.showLoading();
                    
                    // Simulace API volání (zpoždění 1 sekunda)
                    await this.delay(1000);
                    
                    // Provedení převodu
                    const result = this.convertCurrency();
                    
                    // Zobrazení výsledku
                    this.showResult(result);
                    
                } catch (error) {
                    // Zpracování chyb
                    this.showError('Nastala chyba při převodu měny. Zkuste to prosím znovu.');
                    console.error('Chyba při převodu:', error);
                } finally {
                    // Skrytí loading stavu
                    this.hideLoading();
                }
            }

            // Validace vstupních dat
            validateInputs() {
                const amount = parseFloat(this.amountInput.value);
                const fromCurrency = this.fromCurrency.value;
                const toCurrency = this.toCurrency.value;

                // Kontrola, zda je zadaná částka platná
                if (!amount || amount <= 0) {
                    this.showError('Prosím zadejte platnou částku větší než 0.');
                    return false;
                }

                // Kontrola, zda jsou vybrané měny
                if (!fromCurrency || !toCurrency) {
                    this.showError('Prosím vyberte obě měny pro převod.');
                    return false;
                }

                // Kontrola, zda se nejedná o převod stejné měny
                if (fromCurrency === toCurrency) {
                    this.showError('Zdrojová a cílová měna nemohou být stejné.');
                    return false;
                }

                return true;
            }

            // Provedení převodu měny
            convertCurrency() {
                const amount = parseFloat(this.amountInput.value);
                const fromCurrency = this.fromCurrency.value;
                const toCurrency = this.toCurrency.value;

                // Získání směnného kurzu
                const rate = this.exchangeRates[fromCurrency][toCurrency];
                
                if (!rate) {
                    throw new Error('Směnný kurz není k dispozici');
                }

                // Výpočet převedené částky
                const convertedAmount = amount * rate;

                return {
                    originalAmount: amount,
                    convertedAmount: convertedAmount,
                    fromCurrency: fromCurrency,
                    toCurrency: toCurrency,
                    rate: rate
                };
            }

            // Zobrazení výsledku převodu
            showResult(result) {
                const { originalAmount, convertedAmount, fromCurrency, toCurrency, rate } = result;
                
                // Formátování částek na 2 desetinná místa
                const formattedOriginal = originalAmount.toFixed(2);
                const formattedConverted = convertedAmount.toFixed(2);
                const formattedRate = rate.toFixed(6);

                // Zobrazení hlavního výsledku
                this.resultDiv.innerHTML = `
                    <strong>${formattedOriginal} ${fromCurrency}</strong> = 
                    <strong>${formattedConverted} ${toCurrency}</strong>
                `;
                this.resultDiv.classList.add('show');

                // Zobrazení informací o směnném kurzu
                this.exchangeRateInfoDiv.innerHTML = `
                    Směnný kurz: 1 ${fromCurrency} = ${formattedRate} ${toCurrency}<br>
                    <small>Kurzy jsou pouze ilustrativní a mohou se lišit od aktuálních tržních kurzů.</small>
                `;
                this.exchangeRateInfoDiv.style.display = 'block';

                // Skrytí případných chybových zpráv
                this.hideError();
            }

            // Zobrazení chybové zprávy
            showError(message) {
                this.errorDiv.textContent = message;
                this.errorDiv.classList.add('show');
                this.hideResult();
            }

            // Skrytí chybové zprávy
            hideError() {
                this.errorDiv.classList.remove('show');
            }

            // Skrytí výsledku
            hideResult() {
                this.resultDiv.classList.remove('show');
                this.exchangeRateInfoDiv.style.display = 'none';
            }

            // Skrytí všech zpráv
            hideMessages() {
                this.hideError();
                this.hideResult();
            }

            // Zobrazení loading stavu
            showLoading() {
                this.buttonText.innerHTML = '<div class="loading"></div> Převádím...';
                this.form.querySelector('button').disabled = true;
            }

            // Skrytí loading stavu
            hideLoading() {
                this.buttonText.textContent = 'Převést měnu';
                this.form.querySelector('button').disabled = false;
            }

            // Pomocná funkce pro vytvoření zpoždění (simulace API volání)
            delay(ms) {
                return new Promise(resolve => setTimeout(resolve, ms));
            }
        }

        // Inicializace aplikace po načtení DOM
        document.addEventListener('DOMContentLoaded', () => {
            new CurrencyConverter();
        });

        // Dodatečné funkce pro vylepšení uživatelského zážitku

        // Funkce pro výměnu měn
        function swapCurrencies() {
            const converter = document.querySelector('.currency-converter');
            const fromSelect = document.getElementById('fromCurrency');
            const toSelect = document.getElementById('toCurrency');
            
            // Výměna hodnot
            const tempValue = fromSelect.value;
            fromSelect.value = toSelect.value;
            toSelect.value = tempValue;
        }

        // Funkce pro rychlé nastavení často používanych měnových párů
        function setQuickPair(from, to) {
            document.getElementById('fromCurrency').value = from;
            document.getElementById('toCurrency').value = to;
            document.getElementById('amount').focus();
        }

        // Posluchač pro klávesové zkratky
        document.addEventListener('keydown', (e) => {
            // Enter pro převod (když není fokus na tlačítku)
            if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
                e.preventDefault();
                document.getElementById('currencyForm').dispatchEvent(new Event('submit'));
            }
            
            // Escape pro vymazání formuláře
            if (e.key === 'Escape') {
                document.getElementById('currencyForm').reset();
                document.getElementById('result').classList.remove('show');
                document.getElementById('error').classList.remove('show');
            }
        });

        console.log('Převodník měn byl úspěšně načten!');