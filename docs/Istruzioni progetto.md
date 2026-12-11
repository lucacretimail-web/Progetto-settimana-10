# Progetto settimana 10 – App Meteo

## Obiettivo

App React che permette di cercare città in tutto il mondo e vederne il meteo in una pagina di dettaglio: condizioni attuali, temperatura e previsioni dei prossimi giorni.

## Funzionalità

### Ricerca città

- Campo di ricerca per il nome della città dentro un `<form>`: la ricerca parte al submit (Invio o pulsante «Cerca»), mai a ogni lettera digitata.
- Campo vuoto: nessuna azione (né chiamata API né cambio di pagina).
- Città non trovata: messaggio chiaro (es. «Città non trovata, riprova») e resta visibile l'ultima vista valida.
- Città trovata: si apre la pagina di dettaglio della città.

### Città preferite

- Nella home, un gruppo di 3–5 città preferite fisse, in un array nel codice (es. Roma, Milano, Palermo, Berlino).
- Cliccando una città si apre la sua pagina di dettaglio.

### Pagina di dettaglio

- Mostra meteo attuale (condizioni, descrizione, icona), temperatura (attuale e min/max) e previsioni dei prossimi giorni (lista, card o grafico).
- Da qui si può cambiare città con lo stesso campo di ricerca, in alto.

### Routing

- React Router, con le rotte:
  - `/` → home;
  - `/meteo/:cityName` → dettaglio della città (es. `/meteo/Palermo`), che legge `cityName` dalla rotta e chiama l'API;
  - `*` → pagina 404.
- La pagina 404 mostra un messaggio e un link per tornare alla home o al meteo di una città di default.

## API meteo

- Servizio esterno con meteo attuale e previsioni, interrogabile per nome città: consigliato **OpenWeather**, va bene qualsiasi equivalente.
- Serve registrarsi e ottenere una chiave API.
- Chiamate con `fetch` (o `axios`).
- La chiave non va scritta nel codice: sta in un file `.env`, escluso da git (già nel `.gitignore`), e si legge come variabile d'ambiente. Con Vite: `VITE_WEATHER_API_KEY=…` nel `.env`, `import.meta.env.VITE_WEATHER_API_KEY` nel codice.

## Errori

- Ricerca vuota e città non trovata: vedi «Ricerca città».
- Errore di rete o del server: messaggio generico e possibilità di riprovare.
- In nessun caso l'interfaccia si rompe (niente crash, niente schermo bianco).

## Struttura e stile

- Componenti React funzionali (quelli a classe sono ammessi, non richiesti), ben separati. Nomi indicativi:
  - `App`: router e layout generale;
  - `Home`: città preferite, campo di ricerca, eventualmente la data;
  - `CityDetail`: meteo attuale, temperatura, previsioni;
  - `NotFound`: pagina 404;
  - componenti UI: `SearchBar`, `FavoriteCityCard`, `ForecastList`, pulsanti, icone meteo.
- Stile con CSS (o CSS modules, styled-components…). Design libero: l'unico vincolo è rispettare le funzionalità.
- Facoltativi: grafico delle previsioni con una libreria di grafici, layout responsive.

## Checklist

- [ ] Ricerca al submit: non fa nulla se vuota, avvisa se la città non esiste
- [ ] Città preferite fisse e cliccabili nella home
- [ ] Pagina di dettaglio con meteo attuale, temperatura e previsioni
- [ ] Rotte `/`, `/meteo/:cityName` e pagina 404 con link di ritorno
- [ ] API meteo esterna, chiave in `.env` letta da variabile d'ambiente
- [ ] Componenti separati: home, dettaglio, 404, UI
- [ ] Stile in CSS
- [ ] Nessun errore (ricerca vuota, città inesistente, rete) rompe l'interfaccia
