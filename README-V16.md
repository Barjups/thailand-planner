# Thai Planner V16

Sostituire tutti i file del sito nella stessa directory GitHub Pages (thailand-planner). Nessun cambiamento richiesto al backend Google Apps Script. Prima esportare il JSON dalla versione attuale. Il service worker usa cache v16. Non cancellare i dati locali o disconnettersi con modifiche in attesa di sincronizzazione.

## Modifiche
- Timeline rimossa dall'itinerario (come V15); mantenuta la sequenza giornaliera in Oggi.
- Spesa rapida accessibile da tutte le sezioni, baht predefiniti, euro opzionali, pagante, categoria e ripartizione. Il cambio al momento dell'apertura viene registrato; modifica delle spese THB conserva il cambio storico.
- Frecce giorno precedente/successivo, hotel della notte con indirizzo, mappa e prenotazione, scadenze cancellazione in Oggi (entro tre giorni o nella data selezionata).
- To Do in scadenza evidenziati; informazioni essenziali nelle note individuate dai titoli. Le note sono disponibili nella copia locale, non gli allegati o le pagine esterne.
- Controllo dati comprimibile: anomalie finanziarie separate da avvisi, accesso alla voce, ignora/ripristina sul singolo dispositivo. Nessun avviso fuori itinerario per voli internazionali/andata/ritorno. Pagamenti confrontati solo con record collegati da ID e cambio storico disponibile per THB. Possibili duplicati voli solo con importo e identificazione coincidenti. Nessun pagamento storico modificato per eliminare avvisi.
- Stato di sincronizzazione distingue salvataggio locale e invio remoto. Nessun cambiamento a chiavi di storage, autenticazione, API o struttura dei dati.

## Verifiche e limiti
Test Node core/voli, Chromium su dati sintetici con API simulata: 140 verifiche layout e 364 finestre, flussi CRUD, login e sincronizzazione. Test dedicati V16 in test-v16.py. Non testato server reale, iOS Safari, installazione PWA o riapertura offline reale. Non disponibili i dati live per accertare gli avvisi specifici. Testare sui due telefoni prima della partenza, incluso salvataggio offline e successiva sincronizzazione.
