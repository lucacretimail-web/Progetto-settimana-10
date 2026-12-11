# Progettazione: App Meteo (Progetto settimana 10, EPICODE)

## Contesto

L'app permette di cercare una città in tutto il mondo e vederne il meteo in una pagina di dettaglio: condizioni attuali, temperatura e previsioni dei prossimi giorni. Nella home ci sono le città preferite, fisse, e ogni città ha la sua rotta (`/meteo/Roma`).

- **Consegna:** [Istruzioni progetto.md](Istruzioni%20progetto.md), con la checklist dei requisiti.
- **Design:** [Design system.md](Design%20system.md): cieli, icone, font, viste e testi.
- **Base:** lo scaffold di create-vite già su GitHub (commit «Primo commit»), con React in JavaScript e Oxlint.
- **Codice da riprendere** dalla settimana 9 (`../../Settimana 9/Progetto-settimana-9`):
  - da `src/config.js`, l'indirizzo dell'API e la chiave presa da `import.meta.env`;
  - da `MovieGallery`, lo stato unico `status`, la fetch con `async/await` e l'`AbortController` nel cleanup dell'effetto.

## Decisioni tecniche

- **Stack:** React 19 in JavaScript, Vite 8, Oxlint. In più:
  - react-bootstrap + bootstrap per lo stile, `bootstrap-icons` per le icone, `@fontsource-variable/bricolage-grotesque` per il font (`standard.css`, con peso, larghezza e dimensione ottica);
  - `react-router` v8 per le rotte (`BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`, `useNavigate`);
  - Vitest + `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom` e jsdom per i test.

  Una versione entra solo se è uscita da almeno un giorno.
- **Lingua:** l'interfaccia è in italiano, con `<html lang="it">` e le descrizioni di OpenWeather in italiano (`lang=it`). Il codice è in inglese; commenti, README e documenti in italiano.
- **Nomi dei componenti:** quelli suggeriti dalla consegna: `Home`, `CityDetail`, `NotFound`, `SearchBar`, `FavoriteCityCard`, `ForecastList`. In più `Header`, `ThemeToggle`, `ErrorMessage`, `CurrentWeather`, `WeatherIcon`, `Loading`, `WeatherHero` (anteprima delle città preferite nella home), `WeatherScene` (elementi del meteo nel dettaglio), `ForecastChart` (grafico), `Logo` (insegna dell'header), `GaugePanel` (pannello comune delle misure) con `AirQuality`, `SolarRadiation` e `Radioactivity` (qualità dell'aria, raggi UV, radioattività).
- **Nome dell'app:** StazioneMeteo76, in `src/data/app.js` (`APP_NAME`) e scritto a mano nel `<title>` di `index.html`.
- **Scrittura del codice:** valgono sempre le regole di scrittura di Luca (`~/Dev/0-Memoria/note/generale/regole-scrittura-codice.md`). Il codice è compatto, ma senza schiacciare più cose in una riga, e ogni step passa da un agente di pulizia: vedi «Utilizzo AI», in fondo.
- **Città preferite:** Roma, Londra, Mosca, Pechino, New York.
- **Previsioni:** una card per giorno e, sotto, il grafico delle temperature, fatto a mano in SVG senza librerie (5 punti e 2 linee costano meno di una dipendenza).
- **Git:** un commit per ogni step chiuso, a verifica verde. Il push su GitHub (account `lucacretimail-web`) si fa solo quando lo chiede Luca.

## API OpenWeather

Indirizzo base `https://api.openweathermap.org`, con gli endpoint gratuiti. One Call 3.0 resta fuori: chiede la carta di credito anche per il piano gratuito. I fatti qui sotto sono stati verificati con la chiave vera, come per OMDb nella settimana 9.

| Uso | Chiamata | Campi usati |
|---|---|---|
| Da nome a coordinate | `GET /geo/1.0/direct?q=<città>&limit=1&appid=…` | `name`, `local_names.it`, `lat`, `lon`, `country`; `[]` se la città non esiste |
| Meteo attuale | `GET /data/2.5/weather?lat=…&lon=…&units=metric&lang=it&appid=…` | `weather[0].description`, `weather[0].icon`, `main.temp`, `main.temp_min`, `main.temp_max`, `main.humidity`, `wind.speed`, `timezone` |
| Previsioni | `GET /data/2.5/forecast?lat=…&lon=…&units=metric&lang=it&appid=…` | `list[]` (40 voci, una ogni 3 ore per 5 giorni): `dt`, `main.temp_min`, `main.temp_max`, `weather[0].icon`, `weather[0].description`; `city.timezone` |
| Raggi UV e radiazione solare | Open-Meteo, gratuito e senza chiave: `GET https://api.open-meteo.com/v1/forecast?latitude=…&longitude=…&current=uv_index,shortwave_radiation&daily=uv_index_max&timezone=auto&forecast_days=1` (provata l'11/12/2026 su Roma) | `current.uv_index`, `current.shortwave_radiation` (W/m²), `daily.uv_index_max[0]`; OpenWeather nel piano gratuito non li dà |
| Radioattività (solo città preferite) | Safecast, gratuito e senza chiave: `GET https://tt.safecast.org/device/<id>`, passando dal proxy di Vite come `/safecast/device/<id>` | `current_values.when_captured` e i colpi al minuto del tubo (`lnd_7318u`, `lnd_7318c` o `lnd_712u`); provata l'11/12/2026 |
| Qualità dell'aria | `GET /data/2.5/air_pollution?lat=…&lon=…&appid=…` (piano gratuito, provata l'11/12/2026 su Roma: `aqi` 2) | `list[0].main.aqi` (indice da 1, buona, a 5, pessima), `list[0].components` in µg/m³: `pm2_5`, `pm10`, `o3` (e altri non usati) |
| Cielo e icona | nessuna chiamata: si usa il codice `weather[0].icon` (es. `10d`) | la tabella di `src/data/skies.js` lo traduce in cielo e icona di Bootstrap Icons, vedi [Design system.md](Design%20system.md) |

- **Errori:**
  - `401`: la chiave non è valida. Una chiave nuova può metterci qualche ora ad attivarsi;
  - `429`: superato il limite del piano gratuito (60 chiamate al minuto);
  - errori di rete.
- **Chiave:** `VITE_OPENWEATHER_KEY` nel `.env`, che è già nel `.gitignore`. Il `.env.example` ha la variabile vuota e un commento. La chiave la incolla Luca e non passa in chat.
- **Verificato l'11/12/2026** con la chiave vera (attiva circa un'ora dopo la creazione; prima ogni chiamata rispondeva `401`):
  - il geocoding trova le 5 città col nome italiano e restituisce `local_names.it` per tutte: Roma, Londra, Mosca, Pechino, New York (`name` invece è in inglese: Rome, London, Moscow, Beijing);
  - «xqzwv» dà `[]`;
  - il meteo attuale ha tutti i campi usati, con la descrizione in italiano («nubi sparse») e `timezone` in secondi (Pechino 28800);
  - le previsioni hanno 40 voci (`cnt: 40`) e `city.timezone`; `groupForecastByDay` sui dati veri di Pechino dà 5 giorni, dal 12 al 16 dicembre, con minime, massime e icone sensate.

## Rotte e viste

| Rotta | Vista | Cosa mostra |
|---|---|---|
| `/` | `Home` | anteprima, data di oggi (`Intl.DateTimeFormat('it-IT')`) con la città più calda e la più fredda, card delle città preferite col meteo di adesso e l'ora locale, ricerche recenti |
| `/meteo/:cityName` | `CityDetail` | meteo attuale con icona e descrizione, temperatura attuale e min/max, umidità e vento, qualità dell'aria con la manopola, raggi UV col cartello, radioattività col contatore (solo per le 5 città preferite), previsioni dei prossimi 5 giorni e il loro grafico |
| `*` | `NotFound` | «Questa pagina non esiste», link «Torna alla home» e «Meteo di Roma» (la città di default) |

- `App` mette `Header` (il logo come link alla home, `SearchBar` e `ThemeToggle`) sopra le `Routes`, quindi l'header è lo stesso in tutte e tre le viste. Così la ricerca c'è in ogni pagina, ed è il modo di cambiare città dal dettaglio che chiede la consegna.
- `/meteo` senza città non corrisponde a nessuna rotta e cade nella 404.
- Se l'URL contiene una città che non esiste (scritto a mano, es. `/meteo/xqzwv`), `CityDetail` mostra «Nessuna città si chiama «xqzwv»» con il link alla home. Non è una 404 di rotta: la rotta è valida, la città no.

## Struttura dei file (stato finale)

```
Progetto-settimana-10/
├── docs/
│   ├── Istruzioni progetto.md   la consegna
│   ├── Progettazione.md         questo documento
│   └── Design system.md         le scelte di design
├── index.html                   lang="it", titolo «StazioneMeteo76», descrizione col claim
├── .env                         VITE_OPENWEATHER_KEY (fuori da git)
├── .env.example                 la variabile vuota, commentata
├── vite.config.js               plugin React e configurazione di Vitest (jsdom, globals, setup), come nelle slide W10-D4
├── README.md                    articolato, per chi corregge
└── src/
    ├── main.jsx                 CSS di Bootstrap e di Bootstrap Icons, font, index.css, BrowserRouter, App
    ├── App.jsx                  Header sopra le rotte: Home, CityDetail, NotFound
    ├── index.css                token (font, spazi, raggi, cieli), basi su .app, .neu-button
    ├── api/weather.js           fetchJson, findCity, getCityWeather
    ├── data/app.js              APP_NAME e APP_CLAIM («La stazione meteo delle anomalie»)
    ├── data/cities.js           FAVORITE_CITIES ({ name, countryCode, lat, lon, sensor }), DEFAULT_CITY, getCityPath
    ├── data/skies.js            getSkyAndIcon: codice icona di OpenWeather → cielo e icona
    ├── data/air-quality.js      AIR_LEVELS (nome, tono e consiglio per i livelli 1–5), AIR_POLLUTANTS
    ├── data/solar.js            UV_LEVELS (scala dell'OMS) e getUvLevel
    ├── data/radiation.js        GEIGER_TUBES, RADIATION_LEVELS, getRadiationLevel
    ├── utils/forecast.js        groupForecastByDay
    ├── utils/wind.js            toKmh, toKnots
    ├── utils/country.js         getCountryName: codice ISO → nome italiano (Intl.DisplayNames)
    ├── utils/temperature.js     formatTemperature: 14,6 → «15°», col vero segno meno; findExtremes: la più calda e la più fredda
    ├── utils/time.js            formatLocalTime: l'ora in una città dallo scarto da UTC
    ├── utils/recent-cities.js   loadRecentCities, saveRecentCity: le ultime 5 ricerche nel localStorage
    ├── utils/chart.js           getChartPoints: posizioni in % di massime e minime
    ├── hooks/use-city-weather.js  stato del dettaglio e retry
    ├── hooks/use-favorites-weather.js  meteo attuale delle città preferite (anteprima e card)
    ├── hooks/use-theme.js       modalità notte: stato, data-theme, localStorage
    ├── pages/
    │   ├── Home.jsx + .css
    │   ├── CityDetail.jsx
    │   └── NotFound.jsx
    ├── components/
    │   ├── Header.jsx + .css
    │   ├── Logo.jsx + .css         insegna anni '50: scritta e ingranaggio in rilievo (SVG) col 76 affondato
    │   ├── SearchBar.jsx + .css
    │   ├── ThemeToggle.jsx + .css
    │   ├── ErrorMessage.jsx + .css  fulmine + testo, per ricerca e stati d'errore
    │   ├── FavoriteCityCard.jsx + .css
    │   ├── CurrentWeather.jsx + .css
    │   ├── GaugePanel.jsx + .css   pannello delle misure: vasca al centro, livello e consiglio, valori
    │   ├── AirQuality.jsx + .css   qualità dell'aria con la manopola a pallini
    │   ├── SolarRadiation.jsx + .css  raggi UV col cartello colorato
    │   ├── Radioactivity.jsx + .css   radioattività col contatore analogico
    │   ├── ForecastList.jsx + .css
    │   ├── ForecastChart.jsx + .css  grafico delle temperature
    │   ├── WeatherHero.jsx + .css    anteprima delle città (home)
    │   ├── WeatherScene.jsx + .css   sole, luna, pioggia, neve… dietro al dettaglio
    │   ├── WeatherIcon.jsx
    │   └── Loading.jsx
    └── test/setup.js            jest-dom per Vitest; svuota il localStorage dopo ogni test
```

- Ogni componente ha il CSS accanto, annidato come il JSX. Bootstrap fa il grosso; i `.css` tengono token e ritocchi.
- I test stanno accanto al file che provano (`forecast.test.js`, `wind.test.js`, `temperature.test.js`, `time.test.js`, `recent-cities.test.js`, `chart.test.js`, `skies.test.js`, `ForecastChart.test.jsx`, `SearchBar.test.jsx`, `ThemeToggle.test.jsx`, `App.test.jsx`).
- Le dipendenze vanno in una direzione sola: pagine → componenti → api, dati e utils.

## Funzioni e flusso dei dati

```
main.jsx → BrowserRouter → App
App
├─ <Header> (link home + <SearchBar> + <ThemeToggle>), uguale in ogni vista
└─ <main> + <Routes>
   ├─ /                 <Home>        useFavoritesWeather() → <WeatherHero> e FAVORITE_CITIES.map → <FavoriteCityCard> (Link a /meteo/<città>); ricerche recenti
   ├─ /meteo/:cityName  <CityDetail>  useCityWeather(cityName)
   │                                   ├─ loading   → <Loading>
   │                                   ├─ not-found → messaggio + link home
   │                                   ├─ error     → messaggio + «Riprova»
   │                                   └─ ok        → <CurrentWeather> + <ForecastList>
   └─ *                 <NotFound>    link home + link a DEFAULT_CITY
```

### `src/api/weather.js`
- **`getJson(url, service, signal)`**, privata: la chiamata comune ai tre servizi, scritta una volta quando la stessa chiamata era arrivata alla terza copia (OpenWeather, Open-Meteo, Safecast):
  - passa a `fetch` il segnale di chi chiama, così il cleanup dell'effetto può annullarla;
  - se la risposta non è ok, lancia un errore col nome del servizio («OpenWeather: HTTP 401»); altrimenti restituisce il JSON.
- **`fetchJson(path, params, signal)`**, privata: la chiamata a OpenWeather; costruisce l'URL con `URLSearchParams({ ...params, appid, units: 'metric', lang: 'it' })` e passa da `getJson`.
- **`getCurrentWeather({ lat, lon }, signal)`**: il meteo attuale in un punto; la usano `getCityWeather` e l'anteprima della home.
- **`findCity(query, signal)`**: il geocoding. Restituisce `{ name, lat, lon, country }` oppure `null`; `name` è `local_names.it ?? name`.
- **`getSolarRadiation({ lat, lon }, signal)`**, privata: la chiamata a Open-Meteo; restituisce `{ uv, uvMax, radiation }`.
- **`getRadiation({ urn, km }, signal)`**, privata: l'ultima lettura del sensore Safecast della città (il suo `sensor` in `FAVORITE_CITIES`, quindi solo per le preferite); prende i cpm del primo tubo di `GEIGER_TUBES` che il sensore ha e li divide per il suo fattore (334 per i tubi LND 7318, 108 per l'LND 712) per avere la dose in µSv/h.
- **`getCityWeather(cityName, signal)`**:
  - chiama `findCity`; se restituisce `null`, restituisce `null` anche lei;
  - altrimenti chiede insieme, con `Promise.all`, meteo attuale, previsioni, qualità dell'aria, raggi UV e, per le città preferite, radioattività; le ultime tre hanno un loro `.catch(() => null)`, perché sono un di più: se falliscono, il dettaglio si mostra senza il loro pannello invece di finire in errore;
  - restituisce `{ city, current, days, air, solar, radiation }`, con `days = groupForecastByDay(list, timezone, Date.now())`.
- **Proxy di Safecast** in `vite.config.js` (`server.proxy` e `preview.proxy`): Safecast non accetta chiamate dal browser di altri siti (CORS), quindi `/safecast/…` va al nostro server Vite, che lo inoltra a `tt.safecast.org`. Funziona con `npm run dev` e `npm run preview`; su un hosting statico la chiamata fallisce e il pannello non compare.

### `src/utils/forecast.js`
- **`groupForecastByDay(list, timezone, now)`**, funzione pura: l'ora attuale arriva da fuori, così i test la fissano;
  - raggruppa le voci per giorno locale della città (`dt + timezone`, letto in UTC);
  - per ogni giorno restituisce `{ date, min, max, icon, description }`, con icona e descrizione presi dalla voce più vicina a mezzogiorno;
  - salta oggi, che sta già nel meteo attuale, e tiene al massimo 5 giorni.

### `src/utils/wind.js`
- **`toKmh(metersPerSecond)`** e **`toKnots(metersPerSecond)`**, funzioni pure: moltiplicano per `MS_TO_KMH = 3.6` e `MS_TO_KNOTS = 3600 / 1852` (un nodo è un miglio nautico, 1852 m, all'ora) e arrotondano all'intero. Così `CurrentWeather` mostra «18 km/h (10 nodi)».

### `src/hooks/use-theme.js`
- **`useTheme()`** restituisce `{ isDark, toggleTheme }`:
  - il valore iniziale è la scelta salvata nel `localStorage` (`meteo-theme`); se non c'è, quella del sistema (`matchMedia('(prefers-color-scheme: dark)')`);
  - un `useEffect` mette o toglie `data-theme="dark"` su `<html>`;
  - `toggleTheme` cambia il valore e lo salva;
  - letture e scritture del `localStorage` stanno in un `try/catch`: se lo spazio non è disponibile, la modalità vale solo per la visita.

### `src/hooks/use-city-weather.js`
- **`useCityWeather(cityName)`** restituisce `{ status, data, retry }`:
  - `status` vale `'loading' | 'not-found' | 'error' | 'ok'`, un solo valore al posto di più booleani;
  - la fetch sta in `useEffect`, con un `AbortController` nel cleanup: annulla la richiesta vecchia quando la città cambia, e sotto StrictMode;
  - è la forma di W10-D2: la funzione async dentro l'effetto mette `loading`, poi `ok` o `not-found` coi dati, o `error`; un `AbortError` si ignora, perché la richiesta è stata sostituita;
  - `retry` incrementa un contatore fra le dipendenze dell'effetto, così la richiesta riparte;
  - cambiando città, per un render restano i dati della città di prima, finché l'effetto non mette `loading`: costa un fotogramma ed è la forma che il corso insegna.

### Componenti
- **`SearchBar`:** un `<form onSubmit>` con un campo etichettato e il pulsante «Cerca». A ogni invio:
  1. il testo vuoto, dopo `trim`, esce subito: nessuna chiamata e nessun cambio di pagina;
  2. `findCity(testo)`; intanto il pulsante è disabilitato;
  3. se la città non c'è, compare un `Alert` con `ErrorMessage` («Nessuna città si chiama «…». Controlla il nome.») e la pagina resta quella di prima;
  4. per un errore di rete o dell'API, l'`Alert` dice «Il servizio meteo non risponde. Riprova tra poco.»;
  5. se la città c'è, `navigate('/meteo/' + encodeURIComponent(city.name))` e il campo si svuota.
- **`FavoriteCityCard`:** card con il nome della città, la sua ora locale (`formatLocalTime(now, weather.timezone)`), il paese in italiano (`getCountryName`) e, quando il meteo c'è, temperatura, icona e condizioni; tutta cliccabile (`Link` a `/meteo/<città>`).
- **`Home`:** chiama `useFavoritesWeather()` una volta e passa il risultato all'anteprima e alle card; l'istante per la data e le ore locali si legge una volta, all'apertura (`useState(() => Date.now())`); `findExtremes` sceglie la più calda e la più fredda fra le città arrivate; le ricerche recenti si leggono all'apertura con `loadRecentCities`.
- **`getCityPath(name)`** (`data/cities.js`): l'unico punto dove si scrive l'indirizzo del dettaglio, `/meteo/<nome codificato>`; lo usano anteprima, card, ricerca, ricerche recenti e 404.
- **Ricerche recenti:** `SearchBar` chiama `saveRecentCity(city.name)` quando la città esiste, prima di aprirne il dettaglio. La lista tiene 5 nomi, il più recente prima, senza doppioni (maiuscole comprese); dati rovinati o `localStorage` assente → lista vuota.
- **`CurrentWeather`:** città e paese, icona, descrizione, temperatura grande, min/max, umidità, vento in km/h e nodi.
- **`GaugePanel`:** il pannello comune ad aria, raggi UV e radioattività, scritto una volta sola quando è arrivata la seconda misura: titolo, la vasca affondata al centro (un `div` con `role="img"` e `aria-label`, con dentro i `children`), livello, consiglio e fonte da una parte, i valori in un `<dl>` dall'altra.
- **`AirQuality`:** nella vasca del `GaugePanel` («Indice 2 su 5: discreta») tre anelli da 36 pallini (`Array.from` dentro un `map`), ognuno con `--ring` e `--angle` nello `style` e messo al suo posto dal CSS con `rotate` e `translateY`; accesi i primi `Math.round(livello / 5 × 36)`, nel colore del tono del livello (`--level-good`, `--level-moderate`, `--level-bad` in `index.css`, con una serie per i cieli chiari). Al pannello passa nome e consiglio da `AIR_LEVELS[aqi - 1]` e i valori di PM2.5, PM10 e ozono.
- **`Radioactivity`:** nella vasca un contatore analogico in SVG: arco di 240° con fondo scala 1,5 µSv/h, tre zone (`RADIATION_LEVELS`) nei colori dei livelli, tacche a 0, 0,3, 1 e 1,5, lancetta e perno in rilievo. Gli angoli li calcola `pointAt(dose, raggio)`. La lancetta è disegnata verso l'alto e girata sulla dose da un gruppo SVG (`rotate(angolo 50 50)`), così l'animazione CSS delle micro-oscillazioni (`needle-jitter`, con `transform-box: view-box` e l'origine sul perno) si somma alla lettura. La fonte dice sempre a quanti km è il sensore e la data della lettura, perché i sensori sono volontari, lontani e a volte fermi da anni.
- **`SolarRadiation`:** nella vasca il cartello in SVG: triangolo con gradiente e bordo, sole come `polygon` di 32 punte calcolate una volta (`STAR_POINTS`), anello al centro; bordo e sole nel colore del tono di `getUvLevel(uvMax)`. I numeri con `Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 })`.
- **`ThemeToggle`:** il pulsante della modalità notte, con `useTheme`. Ha l'etichetta «Modalità notte» per gli screen reader e `aria-pressed={isDark}`; l'icona è `bi-moon`, o `bi-moon-fill` quando la modalità è accesa.
- **`ErrorMessage`:** il fulmine (`bi-lightning-charge-fill`, con l'animazione del Design system) e il testo dell'errore. Lo usano l'`Alert` della ricerca e gli stati not-found ed error di `CityDetail`.
- **`ForecastList`:** per ogni giorno, il giorno della settimana (`Intl.DateTimeFormat('it-IT', { weekday: 'long' })`), l'icona, la minima e la massima. Da 768 px sono 5 colonne; sotto, una lista a righe.
- **`WeatherIcon`:** `<i className="bi …" aria-hidden="true">` con la classe presa da `src/data/skies.js`; la descrizione è scritta accanto.
- **Cielo della pagina:** `App` tiene il cielo nello stato e lo mette in `data-sky` sulla radice; `CityDetail` lo imposta dal codice icona del meteo attuale (con una prop `onSkyChange`), le altre viste usano `base`.
- **`Loading`:** lo `Spinner` di react-bootstrap con un testo per gli screen reader.
- **`ForecastChart`:** `getChartPoints(days)` dà le posizioni in % (scala comune, margine del 10%); le linee sono una `polyline` SVG, punti, nomi di fine linea, giorni e riquadro sono HTML posizionato in %. Una colonna invisibile per giorno (`role="img"`, `tabIndex={0}`, `aria-label` con i valori) fa da bersaglio a mouse e tastiera; `activeIndex` nello stato dice quale giorno mostrare.
- **`WeatherHero`:** il `Carousel` di react-bootstrap (come il carousel di Bootstrap in W6-D2) con `fade`, `interval={3000}` e senza frecce: una `Carousel.Item` per città preferita, ognuna un `Link` al dettaglio col suo `data-sky` e la sua `WeatherScene`. `pause={false}`: il giro continua anche col puntatore sopra (con la pausa predefinita, `'hover'`, l'anteprima sembrava bloccata, perché il mouse ci resta spesso sopra). Il Carousel risponde alle frecce della tastiera e nasconde le slide non attive (`display: none`, quindi fuori dal Tab). I suoi pallini (`indicatorLabels` «Mostra Roma»…, `aria-current` su quella attiva) scelgono la città; il CSS li ridisegna sotto il pannello a destra.
- **`useFavoritesWeather()`:** chiede il meteo attuale delle cinque città insieme (`getCurrentWeather` con le coordinate di `FAVORITE_CITIES`, senza geocoding); `Promise.allSettled`, quindi una città che fallisce resta senza dati (solo nome e paese) e non ferma le altre.
- **`WeatherScene`:** `SCENES` dice quali livelli ha ogni cielo, `LAYERS` come si disegna ogni livello; le particelle prendono posizione e ritardo dall'indice. `CityDetail` la mostra quando il meteo è pronto.

## Test

`npm test` lancia `vitest run` in jsdom. `fetch` è simulato con `vi.fn`, quindi i test non fanno chiamate vere e non usano la chiave.

| File | Cosa prova |
|---|---|
| `src/utils/forecast.test.js` | voci raggruppate per giorno; min e max giusti; fuso orario (una voce alle 23 UTC cade nel giorno dopo a Pechino); oggi escluso; al massimo 5 giorni |
| `src/components/SearchBar.test.jsx` | campo vuoto o di soli spazi → nessuna fetch, nessuna navigazione; città inesistente → «Nessuna città si chiama…»; errore di rete → messaggio; città trovata → navigazione a `/meteo/<città>` e la città fra le ricerche recenti |
| `src/utils/time.test.js` | ora locale con scarto positivo, negativo e oltre la mezzanotte |
| `src/utils/recent-cities.test.js` | lista vuota all'inizio; la più recente in cima, senza doppioni; al massimo 5; dati rovinati → vuota |
| `src/data/skies.test.js` | sereno di giorno e di notte; pioggia uguale di notte; codice sconosciuto o mancante → cielo `base` |
| `src/data/radiation.test.js` | `getRadiationLevel`: 0 e 0,12 normale, 0,3 elevata, 1 alta |
| `src/data/solar.test.js` | `getUvLevel` arrotonda prima di scegliere (2,4 → basso, 2,6 → moderato); oltre 10 è estremo |
| `src/utils/temperature.test.js` | arrotondamento e simbolo (14,6 → «15°»); segno meno tipografico (−4,2 → «−4°»); −0,3 → «0°», senza segno |
| `src/utils/chart.test.js` | giorni da un bordo all'altro, massima più alta in cima e minima più bassa in fondo; un giorno solo al centro; temperature tutte uguali senza divisione per zero |
| `src/components/ForecastChart.test.jsx` | nomi delle linee coi valori dell'ultimo giorno; giorni raggiungibili da tastiera coi loro valori; riquadro al passaggio del mouse, che sparisce uscendo |
| `src/utils/wind.test.js` | 5 m/s → 18 km/h e 10 nodi; 0 → 0; arrotondamento all'intero |
| `src/components/ThemeToggle.test.jsx` | il click accende e spegne la modalità: `aria-pressed` e `data-theme` su `<html>` cambiano, la scelta finisce nel `localStorage`; senza scelta salvata vale quella del sistema (`matchMedia` simulato) |
| `src/App.test.jsx` (`MemoryRouter`) | `/` mostra le 5 città preferite; il click su una porta al suo dettaglio; `/qualcosa` e `/meteo` mostrano la 404 con i due link; dettaglio con errore di rete → «Riprova», che rilancia la richiesta; qualità dell'aria con manopola, livello e inquinanti; raggi UV col livello e il colore del massimo di oggi; dettaglio intero anche se la chiamata dell'aria o dei raggi UV fallisce; radioattività col sensore della città preferita (chiamata a `/safecast/device/<id>`), e nessuna chiamata per una città che non è fra le preferite |

- **Verifica a ogni step:** `npm run lint && npm test && npm run build`, tutto verde prima del commit.
- **Alla fine (Step 6):**
  - prova nel browser a 360 e a 1440 px, senza errori in console;
  - le tre strade del dettaglio: da un preferito, dalla ricerca, dall'URL scritto a mano;
  - axe senza errori e Lighthouse in modalità mobile, con i numeri nel README.

## Backlog a step

| Step | Compito | Stato |
|---|---|---|
| 0 | **Setup:** cartella `docs/`; dipendenze (react-bootstrap, bootstrap, react-router, Vitest e Testing Library); Vitest in `vite.config.js` e script `test`; `.env` e `.env.example`; prova della chiave e degli endpoint con `curl` (vedi «Da verificare»); via il template di Vite (hero, contatore, asset, `public/icons.svg`); `<html lang="it">`, titolo «Meteo» | fatto |
| 1 | **Rotte e layout:** `App` con `Header` sopra le rotte, `ThemeToggle` con `use-theme.js`, scheletri di `Home` e `CityDetail`, `NotFound` completa; test delle rotte e di `ThemeToggle` | fatto |
| 2 | **API e dati:** `api/weather.js`, `data/cities.js`, `data/skies.js`, `utils/forecast.js`, `utils/wind.js`, `hooks/use-city-weather.js`; test di `forecast` e `wind` | fatto |
| 3 | **Ricerca:** `SearchBar` con i casi vuoto, non trovata, errore, trovata; test | fatto |
| 4 | **Home:** data di oggi e card delle città preferite | fatto |
| 5 | **Dettaglio:** `CurrentWeather`, `ForecastList`, `WeatherIcon`, `Loading`; stati not-found, error e «Riprova»; test di `App` | fatto |
| 6 | **Stile e consegna:** token e cieli (normali e notturni) dal Design system, rilievo neumorfico, fulmine degli errori, responsive, accessibilità nelle due modalità; README articolato sul modello della settimana 9; checklist della consegna spuntata voce per voce | fatto |
| 7 | **Grafico delle previsioni:** massime e minime dei 5 giorni come due linee sotto le card, SVG fatto a mano; riquadro al passaggio del mouse e al focus; test | fatto |
| 8 | **Nome e anteprima:** StazioneMeteo76 nell'header e nel titolo; nella home, al posto del grande titolo, l'anteprima delle città preferite col meteo di adesso, in dissolvenza, coi pallini | fatto |
| 9 | **Elementi del meteo:** sole, luna, stelle, nuvole, pioggia, neve, nebbia e lampi dietro al dettaglio, secondo il cielo; pannelli col fondo pieno | fatto |
| 10 | **Marchio, home e rilievo gommato:** il logo nell'header (insegna anni '50, sullo sfondo, ingranaggio col 76); superficie bombata, spigoli di luce e ombre morbide su tutti gli elementi in rilievo, cielo base crema `#ECE4D0`, luce dei cieli chiari al 62%; nella home la più calda e la più fredda adesso, card col meteo di adesso e l'ora locale, ricerche recenti; test | fatto |
| 11 | **Qualità dell'aria:** chiamata `air_pollution` nel `Promise.all` del dettaglio, `data/air-quality.js`, `AirQuality` con la manopola a pallini in rilievo; test | fatto |
| 12 | **Raggi UV e radiazione solare:** `getSolarRadiation` su Open-Meteo nel `Promise.all`, `data/solar.js` con la scala dell'OMS, `GaugePanel` in comune con l'aria, `SolarRadiation` col cartello colorato; colori dei livelli rinominati `--level-*`; test | fatto |
| 13 | **Radioattività e nome:** l'app diventa StazioneMeteo76; il sensore Safecast di ognuna delle 5 città preferite in `data/cities.js`, `data/radiation.js` coi tubi e i livelli, `getRadiation` col proxy di Vite, `Radioactivity` col contatore analogico a zone verde, gialla e rossa, e l'avviso su distanza e data; test | fatto |

## Requisiti della consegna → dove sono coperti

| Requisito | Dove |
|---|---|
| Ricerca al submit, niente se vuota | `SearchBar`, test di `SearchBar` |
| Città non trovata senza rompere l'interfaccia | `SearchBar` (resta la pagina di prima), `CityDetail` stato `not-found` |
| Città preferite fisse e cliccabili | `data/cities.js`, `FavoriteCityCard`, test di `App` |
| Dettaglio: meteo attuale, temperatura, previsioni | `CurrentWeather`, `ForecastList`, `groupForecastByDay` |
| Cambiare città dal dettaglio | `SearchBar` nel `Header` del layout |
| Rotte `/meteo/:cityName` e 404 con ritorno | `App`, `NotFound`, test di `App` |
| API esterna, chiave in `.env` | `api/weather.js`, `VITE_OPENWEATHER_KEY` |
| Errori di rete con possibilità di riprovare | `fetchJson`, `useCityWeather` (`retry`), test di `App` |
| Componenti separati, stile in CSS | struttura dei file |

## Scelte mie da controllare

Le ho prese io, non Luca: le conferma o le cambia leggendo questo documento.

- **La ricerca verifica la città prima di cambiare pagina:** se non esiste, resta visibile l'ultima pagina valida, come chiede la consegna. Costa una chiamata di geocoding in più, ripetuta dal dettaglio.
- **Nome nell'URL in italiano**, da `local_names.it` (`/meteo/Londra`, non `/meteo/London`), e il geocoding nel dettaglio ripartendo dal nome.
- **Città di default Roma**, quella del link nella pagina 404.
- **Oggi escluso dalle previsioni**, perché sta già nel meteo attuale; restano i 5 giorni successivi, anche se l'ultimo può essere parziale.

## Utilizzo AI

Ausilio di claude code, sistema di memoria e database personale, ogni step segue lo stesso giro, con regole specifiche.

1. **Prima di scrivere:** una volta per sessione si rileggono le regole di scrittura del codice nel database privato (`~/Dev/0-Memoria/note/generale/regole-scrittura-codice.md`): «Nomi nel codice», «Logica», «Pagine web» e la checklist finale. Poi questo documento e il [Design system](Design%20system.md), per la parte dello step.
2. **Scrittura:** Code scrive i file dello step e i loro test. Quando uno step ha parti indipendenti, per esempio l'API e la tabella dei cieli nello Step 2, può dividerle fra più agenti con il workflow agentico. Ogni agente riceve le regole di scrittura e i file che gli toccano, mai tutto il progetto.
3. **Pulizia, con un agente dedicato:** finito lo step, come da prassi personale, un agente che non ha scritto il codice lo rilegge e lo riscrive nella forma più compatta possibile, senza cambiare il comportamento. Il suo compito:
   - toglie ripetizioni, variabili di passaggio, `if` annidati (meglio le uscite anticipate) e codice morto;
   - usa destrutturazione, `?.`, `??`, `map` e `filter`, e tabelle al posto delle catene di `if`;
   - mantiene un'istruzione per riga, il commento di una riga in testa a ogni blocco e il CSS annidato come il JSX: compatto, non schiacciato. Se compattare e leggibilità tirano in direzioni diverse, vince la leggibilità;
   - controlla i nomi (`camelCase`, `PascalCase`, `UPPER_SNAKE_CASE` per le costanti del modulo, `handle…` e `on…`, booleani come domande);
   - lo stesso vale per gli snippet di codice nei documenti di `docs/`.
4. **Verifica:** dopo la pulizia `npm run lint && npm test && npm run build` deve tornare verde. Se un test si rompe, la modifica dell'agente si scarta e si tiene il codice di prima.
5. **Supervisione e controllo mio a ogni giro di scrittura-pulizia-test:** leggo il diff dello step; il commit si fa solo se tutto è in regola.

- **Segreti:** nessun agente vede la chiave di OpenWeather. Sta solo nel `.env`, i test simulano `fetch` e la chiave non passa in chat.
