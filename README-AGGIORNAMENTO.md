# Thailand Planner v8 - revisione di stabilita e interfaccia

Basato sullo ZIP v7. Il database reale e le chiavi localStorage non sono stati modificati. Nessuna Home o sezione Prenotazioni aggiunta. Le versioni precedenti non vengono sovrascritte.

## Pubblicazione
1. Esportare un backup JSON dall'app attualmente in uso e verificare che non ci siano modifiche in attesa di sincronizzazione.
2. Conservare una copia del repository e pubblicare tutti i file applicativi della v8 insieme, nel percorso /thailand-planner/. Il nuovo utilities.css e indispensabile: non aggiornare soltanto app.js. I file test-*, QA-RESULTS.json, build-utilities.cjs e README sono documentazione e test, non dipendenze runtime.
3. Aprire online, ricaricare la pagina e controllare il primo accesso, i voli e il totale budget prima di usare la nuova versione sui due dispositivi. Il service worker usa la cache v14. Non cancellare i dati del sito senza backup.
4. Il backend Google Apps Script non e incluso e non e stato contattato durante i test. La prova in produzione va effettuata prima di dichiarare stabile il rilascio.

## Interventi
- Rendering completo a partire da uno snapshot comune; errori di rendering di una sezione segnalati senza impedire l'aggiornamento delle altre.
- Riepilogo voli indipendente dalle giornate. Interni rimossi dalle card e dalla timeline dell'itinerario; rimangono nel riepilogo e nella sezione Oggi. Internazionali in righe sintetiche nelle giornate.
- Andata/ritorno separati, scali e importi leggibili. Codici IATA dopo i nomi delle citta riconosciuti anche se il paese contiene una sigla di tre lettere. Nessuna nuova struttura dati.
- Layout a una colonna sotto 1024 px; navigazione inferiore con un'unica voce attiva. Sidebar a partire da 1024 px. Su mobile riepilogo voli in Itinerario e non sopra Budget/Oggi/To Do/Note.
- Stili, SVG e font di sistema senza CDN Tailwind, Font Awesome o Google Fonts. SortableJS rimane la dipendenza esterna esistente. Nuovo foglio utilities.css generato con Tailwind CSS 4.1.10 (MIT). Non richiede npm in produzione. Per rigenerarlo dopo modifiche alle classi HTML/JS: installare localmente tailwindcss@4.1.10 e lanciare node build-utilities.cjs dalla cartella del progetto.
- Caricamento e stato accesso distinti; nessun invio del viaggio predefinito vuoto se la sessione scade mentre esistono modifiche locali in attesa. Se manca la copia locale leggibile, l'invio viene bloccato e il flag pending rimane. Accesso annullato ripetibile dal pulsante Accedi/Riprova.
- Ripristinata funzione toggleTodo mancante. Modali con scroll verticale, controlli piu ampi, prezzi non spezzati. Il font di sistema sostituisce Plus Jakarta Sans per evitare dipendenza remota.
- La logica di calcolo e riconciliazione economica esistente e stata preservata. La formattazione prezzi e il titolo leggibile della prenotazione possono variare, senza alterare importi o chiavi di collegamento.

## QA eseguito
- Node: test-core.cjs e test-flights.cjs, controllo sintassi JS.
- Chromium isolato, HTML/CSS/JS locali reali, dati sintetici, fetch/localStorage simulati, tutte le richieste di rete bloccate. 14 viewport (320x568, 360x640, 375x667, 390x844, 412x915, 430x932, 600x960, 768x1024, 820x1180, 844x390, 1024x768, 1280x800, 1440x900, 1920x1080), due temi, cinque sezioni: 140 verifiche di geometria/overflow e navigazione, 308 verifiche di geometria dei form (11 tipologie x 14 x 2). Zero fallimenti nella suite finale. Sono test geometrici, non un giudizio estetico automatico. Screenshot rappresentativi acquisiti separatamente e ispezionati.
- Form di creazione, modifica e cancellazione con dati sintetici (giornate, hotel, attivita, spostamenti, voli con scali, To Do, note, spese pagate e previsioni); acconti e rimborsi. Budget serializzato invariato durante le verifiche di layout, importi tornano al totale originale dopo le operazioni di prova.
- Login annullato e retry, aggiornamento revisione remota simulato, conferma salvataggio, recupero pending con token scaduto, blocco invio con cache mancante.
- QA-RESULTS.json e test-browser.py inclusi. Per riprodurre: Python con playwright e Chromium installato; impostare CHROMIUM_PATH se necessario, poi python test-browser.py. I risultati e gli screenshot vengono scritti in /tmp/planner-v8-qa o PLANNER_QA_OUT.

## Limiti
Le risoluzioni sono emulazioni Chromium, non dispositivi fisici. Non verificati Safari/WebKit, Firefox, browser meno recenti, tastiere virtuali native, PWA installata, service worker realmente attivo, drag-and-drop SortableJS, ripristino backup reale, backend e database reali. Il test usa un mock del protocollo desunto dal frontend, non conferma che il server reale supporti ogni operazione. Test delle operazioni principali eseguiti a 390 px, non ripetuti su ogni dispositivo. Non garantisce assenza assoluta di bug. Prima della produzione controllare iOS/Android e la sincronizzazione con una copia di prova, senza scrivere sui dati reali.
