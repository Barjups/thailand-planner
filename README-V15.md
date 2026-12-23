# Thai Planner - aggiornamento v15 (cache)

## Pubblicazione
1. Esporta JSON dall'app attuale e verifica lo stato Sincronizzato su entrambi i dispositivi.
2. Conserva una copia del repository. Carica insieme index.html, app.js, planner-features.js, styles.css, sw.js e gli altri file applicativi dello ZIP nella root del repository GitHub Pages.
3. Apri online su entrambi i telefoni, ricarica e verifica dati, importi e sincronizzazione. Non cancellare i dati del sito senza backup.
4. Prova la modalita aereo dopo un caricamento online completo. Verifica una nota di prova e la sincronizzazione al ritorno online.

## Modifiche
- Eliminata la timeline duplicata dalle giornate dell'itinerario; mantenuta la vista Oggi con voli, hotel, trasporti e attivita.
- Pannelli budget adattivi: pagamento totale o parziale, scelta pagante obbligatoria, ripartizione delle previsioni collegate, rimborsi e conferme di eliminazione. Controllo importi e messaggi inline. Form spesa/previsione adattati a smartphone.
- Cache statica v15. Nessuna modifica alle chiavi localStorage, al backend o allo schema dei dati.
- Il codice sorgente e i test sono inclusi. README-AGGIORNAMENTO.md descrive la precedente versione v8/cache v14; per questo rilascio prevale questo documento.

## Verifiche
Node: sintassi, test-core e test-flights passati. Chromium con API simulata: 140 verifiche di layout, 364 verifiche di form, zero errori di geometria; sette gruppi di test funzionali passati. Prove aggiuntive: importo sopra il saldo rifiutato, modifica ripartizione collegata, pagante obbligatorio e annullamento senza modifiche.

## Limiti e raccomandazioni
Non verificati backend reale, Safari/iOS, tastiera fisica/virtuale del telefono, service worker realmente attivo, installazione PWA, trascinamento con SortableJS. Il backend non e incluso. Il cambio offline e una stima se non esiste un dato memorizzato. Alcune finestre native fuori dal budget (accesso, importazione, ripristino, cancellazioni itinerario) restano intenzionalmente invariate. Prima del viaggio e prioritario verificare offline, sincronizzazione a due dispositivi, cambio THB ed esportazione JSON; non introdurre nuovi flussi complessi a ridosso della partenza.
