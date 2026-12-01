# Thailand Planner v3 - candidato al rilascio

## Installazione prudente
1. Esportare il JSON dalla versione attuale e conservarlo in un luogo privato.
2. Conservare una copia del sito e del backend Apps Script. Provare questa versione in un ambiente separato con una copia dei dati, non sul database di produzione. Il percorso di pubblicazione previsto resta `/thailand-planner/`.
3. Pubblicare tutti i file dell'archivio insieme. Aprire online, aggiornare la pagina e controllare il service worker v9.
4. Verificare che il backend mantenga i nuovi campi `_uid`, `settings.refunds`, i campi dei voli, le valute e i metadati delle spese dopo salvataggio e rilettura. Provare due dispositivi, inclusi conflitti e riconnessione offline. Solo allora pubblicare in produzione.

## Funzionamento
- Voli: assegnare lo stesso codice di gruppo a tutte le tratte di una prenotazione; indicare il prezzo totale su una sola tratta. Non viene dedotto automaticamente che due PNR uguali siano lo stesso acquisto. Se il volo e gia registrato manualmente nel budget, selezionare l'esclusione dal budget nel modulo del volo. Il campo pagato da non viene interpretato come prova di pagamento: usare Registra pagamento nel budget.
- Il budget conserva le spese effettive e calcola il residuo in base al costo corrente. Se il costo scende sotto l'importo gia versato, viene mostrato un avviso, senza cancellare o alterare pagamenti storici. Controllare possibili duplicati preesistenti dopo la migrazione.
- Valute: importi originali e conversione memorizzati per le spese; i pagamenti parziali sono inseriti in euro. Il cambio e indicativo.
- IATA comuni: fuso suggerito automaticamente; per altri aeroporti compilare i campi IANA. Indicare la data di arrivo se diversa da quella di partenza. Scali calcolati nel centro prenotazioni per tratte consecutive con aeroporti corrispondenti.
- Rimborsi: in Budget, separati dalle spese di viaggio. Scadenze: avvisi interni, non notifiche push.
- Sincronizzazione: merge per record di primo livello; modifiche incompatibili allo stesso record (anche due modifiche nella stessa giornata) richiedono risoluzione manuale. Impostazioni incluse nel dialogo dei conflitti.
- Offline: manifest, icone, cache dei file locali obbligatori, cache delle librerie esterne e CSS di emergenza. Le librerie CDN non sono state completamente integrate localmente. La consultazione offline con sessione precedentemente salvata e consentita anche se scaduta; il server deve riautenticare alla riconnessione.

## Verifiche effettuate
- `node --check` per tutti i file JS.
- `node test-core.cjs`: merge, conflitti, eliminazione, conversione e fusi orari.
- Chromium con DOM isolato e dati sintetici: rendering senza eccezioni, una previsione per gruppo, durata volo, acconto 150 su 600 con residuo 450, rimborso separato.
- Non verificati: backend reale, distribuzione su hosting, dipendenze CDN reali, installazione e cache PWA effettive su iPhone/Android, sincronizzazione end-to-end con due dispositivi. Navigazione verso il sito di test bloccata dall'ambiente; il test Chromium ha usato HTML e script iniettati localmente.

## v4
- Rimossi Home, Prenotazioni e importazione Saudia dal frontend; apertura su Itinerario.
- Avvisi in Itinerario, rimborsi mantenuti in Budget.
- Inserimento di piu tratte nello stesso form, con gruppo generato automaticamente, prezzo una sola volta e scali visibili nella lista voli. Modifica delle tratte esistenti singolarmente.
- Cache v10. Test Node: test-core.cjs e test-flights.cjs. Test browser e backend reale non verificati.

## v5
Asset JavaScript versionati e cache v11; precedenza alla rete per risorse locali. Totale viaggio (pagato + previsto), stato pagamento esplicito, eliminazione tratta o gruppo, conservazione storico. Prezzi uguali nello stesso gruppo contati una volta; importi diversi richiedono correzione manuale. Nessuna modifica al backend.


## Versione 6
- Schede voli compatte raggruppate per prenotazione e direzione, con dettagli espandibili, durata, scali e azioni.
- Titoli leggibili per spese collegate ai voli, anche gia pagate; identificativi interni invariati.
- Navigazione mobile unica con stato attivo, palette voli coordinata, rimborsi sotto il riepilogo, spaziature e focus.
- Cache v12. Nessuna modifica al backend o alle chiavi di storage.
- Test Node superati; browser bloccato da restrizione di navigazione, resa visiva e backend non verificati.
