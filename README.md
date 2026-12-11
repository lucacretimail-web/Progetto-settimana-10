# StazioneMeteo76 — La stazione meteo delle anomalie

App in React per vedere il meteo di qualsiasi città del mondo. Una ricerca porta alla pagina di dettaglio
della città, con le condizioni attuali, la temperatura, umidità e vento, la qualità dell'aria, i raggi UV,
le previsioni dei prossimi 5 giorni e il loro grafico; per le cinque città preferite anche la radioattività,
letta dal sensore volontario più vicino. Nella home un'anteprima fa scorrere in dissolvenza le cinque città
preferite (Roma, Londra, Mosca, Pechino e New York) col meteo di adesso, ognuna col suo cielo; sotto ci sono
le loro card, con l'ora locale.

Il fondo della pagina prende il colore del cielo della città in quel momento: blu se è sereno, ardesia se piove,
indaco di notte. Dietro al dettaglio compaiono gli elementi del tempo che fa: sole, luna e stelle, nuvole,
pioggia, neve, nebbia, lampi. Card, campi e pulsanti sono in rilievo (neumorphism). Un pulsante accende la modalità notte.
I dati arrivano da [OpenWeather](https://openweathermap.org); i raggi UV da [Open-Meteo](https://open-meteo.com)
e la radioattività da [Safecast](https://safecast.org), tutti e due gratuiti e senza chiave.

Progetto della settimana 10 del master EPICODE: React Router con rotte parametriche, chiamate a un'API esterna,
chiave API in `.env`, gestione degli errori.

---

## ▶️ Avvio

Serve Node 20.19 o più recente (lo chiede Vite 8).

La chiave di OpenWeather va in un file `.env` nella cartella del progetto, escluso da git. Si parte da `.env.example`:

```bash
cp .env.example .env
```

e si scrive la chiave dopo l'uguale:

```
VITE_OPENWEATHER_KEY=la-tua-chiave
```

La chiave si crea gratis su <https://home.openweathermap.org/api_keys>. Una chiave nuova si attiva entro un paio
d'ore: prima OpenWeather risponde `401 Invalid API key` e l'app mostra «Il servizio meteo non risponde».

```bash
npm i
npm run dev      # sviluppo, su http://localhost:5173
npm test         # test automatici (Vitest)
npm run lint     # controllo del codice (Oxlint)
npm run build    # versione da pubblicare, in dist/
npm run preview  # prova della build
```

La radioattività passa dal proxy di Vite (vedi «Extra»): c'è con `npm run dev` e `npm run preview`. Servendo
`dist/` con un altro server il suo pannello non compare, e il resto dell'app funziona lo stesso.

Vite mette le variabili `VITE_` nel JavaScript che arriva al browser: la chiave resta fuori dal codice sorgente
e da git, come chiede la consegna, ma chi apre l'app pubblicata può leggerla. Per un esercizio va bene; un'app vera
passerebbe da un piccolo server che fa da intermediario.

---

## 📋 Piano d'azione

Il lavoro è andato per step: a ogni step il codice, i suoi test, poi un agente di pulizia che rilegge il codice
senza averlo scritto e lo rende più compatto, e infine lint, test e build verdi. Progetto, design e scelte stanno
in [`docs/`](docs/).

| Step | Cosa | Fatto |
|---|---|---|
| 0 | Setup | Dipendenze, Vitest, `.env` ed `.env.example`, via il template di Vite; chiamate provate con la chiave vera |
| 1 | Rotte e layout | `/`, `/meteo/:cityName`, 404 per tutto il resto; header comune; modalità notte con la scelta salvata |
| 2 | API e dati | Le chiamate a OpenWeather annullabili, il raggruppamento delle previsioni per giorno, vento e cieli |
| 3 | Ricerca | Parte all'invio, non fa niente se il campo è vuoto, avvisa se la città non esiste o il servizio non risponde |
| 4 | Home | Data di oggi e le cinque città preferite, col paese in italiano |
| 5 | Dettaglio | Meteo attuale, previsioni, caricamento, città inesistente, errore con «Riprova», cielo della pagina |
| 6 | Stile e consegna | Cieli e modalità notte, rilievo, fulmine sugli errori, responsive, accessibilità, questo README |
| 7 | Grafico | Massime e minime dei 5 giorni come due linee, SVG fatto a mano, riquadro al passaggio del mouse e al focus |
| 8 | Nome e anteprima | Il nome dell'app (allora StazioneMeteo74); nella home l'anteprima delle città preferite col meteo di adesso, coi pallini |
| 9 | Elementi del meteo | Sole, luna, stelle, nuvole, pioggia, neve, nebbia e lampi dietro al dettaglio |
| 10 | Logo, home e rilievo | Il logo anni '50 con l'ingranaggio; rilievo gommato; nella home la più calda e la più fredda, card col meteo e l'ora locale, ricerche recenti |
| 11 | Qualità dell'aria | Nel dettaglio, una manopola a pallini in rilievo col livello da 1 a 5 (verde, ambra o rosso), il consiglio e PM2.5, PM10, ozono |
| 12 | Raggi UV | Nel dettaglio, il cartello delle radiazioni ottiche colorato per livello, UV adesso e massimo di oggi, radiazione solare |
| 13 | Radioattività e nome | StazioneMeteo76; per le 5 città preferite un contatore analogico col sensore Safecast più vicino, e l'avviso su distanza e data |

---

## 🗂️ Struttura dei file

| Percorso | Cosa contiene |
|---|---|
| `docs/Istruzioni progetto.md` | La consegna, ripulita |
| `docs/Progettazione.md` | Scelte tecniche, rotte, funzioni, test, backlog a step |
| `docs/Design system.md` | Cieli, rilievo, tipografia, viste, testi, accessibilità |
| `index.html` | `lang="it"`, titolo e descrizione |
| `.env.example` | La variabile della chiave, vuota e commentata |
| `src/main.jsx` | CSS di Bootstrap, icone, font, `index.css`; `BrowserRouter` attorno ad `App` |
| `src/App.jsx` | Il cielo della pagina, l'header e le rotte |
| `src/index.css` | Token del design system, cieli, basi, pulsante in rilievo |
| `src/api/weather.js` | Le chiamate a OpenWeather |
| `src/data/` | Nome dell'app; città preferite e di default; tabella dei cieli e delle icone; livelli della qualità dell'aria, dei raggi UV e della radioattività, coi sensori Safecast |
| `src/utils/` | Previsioni per giorno, vento, temperatura e estremi, ora locale, ricerche recenti, nome del paese, punti del grafico |
| `src/hooks/` | Meteo della città (`useCityWeather`) e delle preferite (`useFavoritesWeather`), modalità notte (`useTheme`) |
| `src/pages/` | `Home`, `CityDetail`, `NotFound` |
| `src/components/` | Header e logo, ricerca, modalità notte, anteprima dei cieli, card, meteo attuale, pannello delle misure con qualità dell'aria, raggi UV e radioattività, previsioni, grafico, scena del meteo, icona, caricamento, errore; il CSS accanto a ogni componente |
| `src/**/*.test.js(x)` | I test, accanto al file che provano |

---

## 🧭 Rotte

| Rotta | Vista |
|---|---|
| `/` | Home: anteprima delle città, data di oggi e città preferite |
| `/meteo/:cityName` | Dettaglio della città, es. `/meteo/Roma`, `/meteo/New%20York` |
| tutto il resto, anche `/meteo` senza città | Pagina 404 con «Torna alla home» e «Meteo di Roma» |

Un indirizzo con una città che non esiste (`/meteo/xqzwv`) non è una 404: la rotta è valida, quindi il dettaglio
dice «Nessuna città si chiama «xqzwv»» e offre la home.

---

## ⚛️ Componenti e funzioni

| Nome | Dove | Cosa fa |
|---|---|---|
| `App` | `src/App.jsx` | Tiene il cielo della pagina (`data-sky`), mette l'header sopra le rotte |
| `Header` | `components/` | Il logo in rilievo come link alla home, ricerca, modalità notte |
| `Logo` | `components/` | Insegna anni '50 sullo sfondo: «Stazione Meteo» e un ingranaggio pieno col 76 affondato |
| `SearchBar` | `components/` | Cerca all'invio; verifica la città prima di cambiare pagina |
| `ThemeToggle` | `components/` | Interruttore della modalità notte, con `aria-pressed` |
| `FavoriteCityCard` | `components/` | Card in rilievo di una città preferita, tutta un link: ora locale, temperatura e condizioni di adesso |
| `CurrentWeather` | `components/` | Città, condizioni, temperatura grande, minima, massima, umidità, vento |
| `GaugePanel` | `components/` | Pannello comune delle misure: vasca al centro, livello e consiglio, valori |
| `Radioactivity` | `components/` | Radioattività delle città preferite: contatore analogico a zone, dose, colpi al minuto, data e avviso |
| `SolarRadiation` | `components/` | Raggi UV: cartello colorato per livello, UV adesso e massimo, radiazione solare |
| `AirQuality` | `components/` | Qualità dell'aria: manopola a pallini col livello, consiglio, PM2.5, PM10 e ozono |
| `ForecastList` | `components/` | Un giorno per riga sul telefono, cinque card da 768 px |
| `ForecastChart` | `components/` | Grafico di massime e minime, con riquadro al passaggio del mouse e al focus |
| `WeatherHero` | `components/` | Anteprima delle città preferite col meteo di adesso: `Carousel` di react-bootstrap in dissolvenza, coi pallini |
| `WeatherScene` | `components/` | Sole, luna, stelle, nuvole, pioggia, neve, nebbia e lampi dietro al dettaglio |
| `WeatherIcon` | `components/` | L'icona di Bootstrap Icons per il codice di OpenWeather |
| `ErrorMessage` | `components/` | Il fulmine accanto al testo di un errore |
| `Loading` | `components/` | Spinner e testo, annunciati come stato |
| `Home`, `CityDetail`, `NotFound` | `pages/` | Le tre viste |
| `findCity`, `getCityWeather` | `api/weather.js` | Da nome a coordinate; poi meteo attuale e previsioni insieme |
| `useCityWeather` | `hooks/` | Stato della richiesta (`loading`, `not-found`, `error`, `ok`) e `retry` |
| `useFavoritesWeather` | `hooks/` | Meteo attuale delle cinque città preferite, insieme, per anteprima e card |
| `useTheme` | `hooks/` | Modalità notte: sistema alla prima visita, poi la scelta salvata |
| `groupForecastByDay` | `utils/forecast.js` | Le voci ogni 3 ore diventano un riepilogo per giorno |
| `toKmh`, `toKnots` | `utils/wind.js` | Vento da m/s a km/h e nodi |
| `formatTemperature` | `utils/temperature.js` | «15°», col vero segno meno: «−4°» |
| `findExtremes` | `utils/temperature.js` | La città più calda e la più fredda fra quelle arrivate |
| `formatLocalTime` | `utils/time.js` | L'ora in una città dallo scarto da UTC: «04:39» |
| `loadRecentCities`, `saveRecentCity` | `utils/recent-cities.js` | Le ultime 5 città cercate, nel `localStorage` |
| `getCountryName` | `utils/country.js` | Da `GB` a «Regno Unito» |
| `getChartPoints` | `utils/chart.js` | Posizioni in % di massime e minime, su una scala comune |
| `getSkyAndIcon` | `data/skies.js` | Dal codice `10d` al cielo `rain` e all'icona `bi-cloud-rain` |

Lo stato della richiesta è un valore solo, non tre booleani che possono contraddirsi. La fetch segue lo schema
delle slide W10-D2: una funzione async dentro l'effetto e l'`AbortController` nel cleanup.

```js
// src/hooks/use-city-weather.js (estratto)
useEffect(() => {
  const controller = new AbortController()

  async function load() {
    setStatus('loading')
    try {
      const result = await getCityWeather(cityName, controller.signal)
      setData(result)
      setStatus(result ? 'ok' : 'not-found')
    } catch (error) {
      if (error.name !== 'AbortError') setStatus('error')
    }
  }

  load()
  return () => controller.abort()
}, [cityName, attempt])
```

---

## 🌐 API

Quattro chiamate gratuite di OpenWeather, tutte con `units=metric` e `lang=it`:

| Uso | Chiamata |
|---|---|
| Da nome a coordinate | `GET /geo/1.0/direct?q=<città>&limit=1` |
| Meteo attuale | `GET /data/2.5/weather?lat=…&lon=…` |
| Previsioni (40 voci, una ogni 3 ore) | `GET /data/2.5/forecast?lat=…&lon=…` |
| Qualità dell'aria (indice da 1 a 5 e inquinanti) | `GET /data/2.5/air_pollution?lat=…&lon=…` |

I raggi UV e la radiazione solare li dà Open-Meteo, gratuito e senza chiave, perché OpenWeather nel piano gratuito non li ha:
`GET https://api.open-meteo.com/v1/forecast?latitude=…&longitude=…&current=uv_index,shortwave_radiation&daily=uv_index_max`.

La radioattività, solo per le 5 città preferite, viene dal sensore Safecast più vicino (`GET https://tt.safecast.org/device/<id>`).
Safecast non accetta chiamate dal browser di altri siti, quindi passa dal proxy di Vite (`/safecast/…` in `vite.config.js`):
funziona con `npm run dev` e `npm run preview`. I sensori sono volontari, lontani e a volte fermi da anni: il pannello dice sempre
a quanti km è il sensore e la data della lettura.

- **Nome italiano:** il geocoding restituisce `name` in inglese (Rome, Beijing) e `local_names.it` in italiano;
  l'app usa il secondo, così l'indirizzo resta `/meteo/Pechino`.
- **Città inesistente:** il geocoding risponde `[]`, che diventa «Nessuna città si chiama…».
- **Errori:** una risposta d'errore (401, 429, 5xx) o la rete assente
  diventano «Il servizio meteo non risponde», con «Riprova» nel dettaglio.
- **Previsioni per giorno:** le 40 voci si raggruppano per giorno locale della città (l'ora UTC spostata del suo fuso),
  con minima, massima e l'icona più vicina a mezzogiorno. Oggi è escluso, perché c'è già il meteo attuale.

Provato l'11/12/2026 con la chiave vera: le cinque città preferite si trovano col nome italiano, «xqzwv» dà `[]`,
Pechino risponde con «nubi sparse», −4° e cinque giorni di previsioni.

---

## 🎨 Design

Il design è descritto per intero in [`docs/Design system.md`](docs/Design%20system.md). In breve:

- **Cieli:** il codice icona di OpenWeather sceglie il cielo; il testo ha sempre almeno 4,5:1 di contrasto.

  | Cielo | Fondo | Testo | Contrasto |
  |---|---|---|---|
  | sereno | `#1E5FA6` | `#FFFFFF` | 6,48 |
  | nuvoloso | `#56677A` | `#FFFFFF` | 5,81 |
  | notte | `#1A1F45` | `#FFFFFF` | 15,84 |
  | pioggia | `#34495E` | `#FFFFFF` | 9,29 |
  | temporale | `#2B2640` | `#FFFFFF` | 14,44 |
  | neve | `#E9EFF4` | `#16222E` | 13,91 |
  | nebbia | `#C9CFD4` | `#16222E` | 10,26 |
  | neutro (home, 404), crema carta vecchia | `#ECE4D0` | `#16222E` | 12,73 |

- **Modalità notte:** scurisce ogni cielo, anche quelli già scuri; alla prima visita segue il sistema, poi ricorda la scelta.
- **Rilievo gonfio:** luce in alto a sinistra e ombra in basso a destra, ricavate dal colore del cielo; un gradiente
  radiale fa la superficie a cuscino, che sfuma nel fondo senza bordo (concava quando si preme).
  Card e pannelli emergono; campo di ricerca, avvisi e pulsanti premuti affondano.
- **Tipografia:** Bricolage Grotesque, una famiglia sola; la temperatura è enorme e leggera (peso 200), la scritta del logo stretta e pesante.
- **Logo:** un'insegna anni '50 originale, direttamente sullo sfondo: «Stazione Meteo» e un ingranaggio pieno col 76 in una vasca affondata.
- **Anteprima (home):** le città preferite col meteo di adesso, una ogni 3 s, ognuna col suo cielo e la sua scena;
  è il `Carousel` di react-bootstrap: i pallini scelgono la città, e il giro continua anche col puntatore sopra.
- **Scena (dettaglio):** gli elementi del tempo dietro al contenuto, tenui e lontani dal testo; card e pannelli
  hanno il fondo pieno, così i dati tengono il contrasto.
- **Misure (dettaglio):** qualità dell'aria, raggi UV e radioattività stanno in un pannello comune, con al centro
  una vasca affondata: la manopola a pallini, il cartello delle radiazioni ottiche, il contatore con la lancetta.
  Verde, ambra e rosso dicono il livello, che è scritto anche in parole.
- **Grafico:** due linee nell'inchiostro del cielo, coi nomi a fine linea al posto della legenda; i valori
  stanno nelle card sopra e nel riquadro che compare al passaggio del mouse o al focus.
- **Movimento:** il cielo cambia colore in 600 ms, il fulmine accanto a un errore «scocca» una volta, l'anteprima
  e la scena si muovono piano; nelle misure la lancetta trema attorno alla lettura, i pallini dell'aria respirano
  e il cartello UV pulsa. Con il movimento ridotto del sistema si ferma tutto, tranne il giro dell'anteprima, che
  passa di città senza dissolvenza: il Carousel di Bootstrap non lo ferma.

---

## 🧩 CSS

CSS annidato come il JSX, un file accanto a ogni componente, valori presi dai token. I colori del cielo sono
proprietà registrate, così il passaggio da un cielo all'altro si anima e tutto quello che ne deriva lo segue:

```css
/* src/index.css (estratto) */
@property --sky-bg {
  syntax: '<color>';
  inherits: true;
  initial-value: #ece4d0;
}

.app {
  --neu-light: color-mix(in srgb, var(--sky-bg), white var(--neu-light-amount));
  --neu-dark: color-mix(in srgb, var(--sky-bg), black var(--neu-dark-amount));
  --neu-surface: radial-gradient(130% 130% at 28% 22%, var(--neu-hi) 0%, var(--sky-bg) 52%, var(--neu-lo) 100%);
  --neu-no-inset: inset 0 0 0 transparent, inset 0 0 0 transparent;
  --neu-raised: var(--neu-no-inset), 12px 12px 28px var(--neu-dark), -12px -12px 28px var(--neu-light);
  background-color: var(--sky-bg);
  transition: --sky-bg var(--duration-sky) ease-out;
}

[data-sky='rain'] {
  --sky-bg: #34495e;
  --sky-ink: #fff;
  --sky-ink-muted: #cbd6e1;
}
```

---

## ♿ Accessibilità

- Un solo `h1` per vista, titoli in ordine, `lang="it"`; le card sono link, «Cerca», «Riprova» e la luna sono pulsanti.
- Il campo di ricerca ha un'etichetta per gli screen reader; il pulsante della luna si chiama «Modalità notte»
  e dice se è acceso con `aria-pressed`.
- Le icone sono decorative (`aria-hidden`): il significato lo porta il testo accanto; nelle previsioni la descrizione
  e le parole «minima» e «massima» sono scritte per gli screen reader.
- Gli avvisi hanno `role="alert"`, il caricamento `role="status"`; un errore ha il fulmine, non solo un colore.
- Il focus è un contorno di 3 px nel colore del testo, visibile su ogni cielo.
- L'anteprima della home gira da sola, senza fermarsi; le città nascoste non si raggiungono col
  tasto Tab, e le frecce della tastiera cambiano città. Il titolo della home è il claim, «La stazione meteo delle anomalie»,
  e gli screen reader lo leggono col nome davanti: «StazioneMeteo76: La stazione meteo delle anomalie».
- Il grafico si legge anche da tastiera: ogni giorno è una colonna raggiungibile, con nome e valori.
- Il neumorphism si distingue poco per natura: il campo di ricerca ha anche un bordo con almeno 3:1 di contrasto,
  e ogni pulsante ha un testo o un'icona a pieno contrasto. Bersagli alti almeno 44 px.

---

## ✅ Riepilogo requisiti

- [x] Ricerca della città: non fa niente se il campo è vuoto, avvisa se la città non esiste
- [x] Città preferite fisse e cliccabili nella home (Roma, Londra, Mosca, Pechino, New York)
- [x] Pagina di dettaglio con meteo attuale, temperatura e previsioni dei prossimi giorni
- [x] Dal dettaglio si cambia città con la ricerca dell'header
- [x] Rotte `/meteo/:cityName` e pagina 404 con il ritorno alla home e al meteo di default
- [x] API meteo esterna (OpenWeather), chiave in `.env` letta da variabile d'ambiente, `.env` fuori da git
- [x] App in React con componenti funzionali separati: home, dettaglio, 404, componenti UI
- [x] Stile in CSS (più Bootstrap), design libero
- [x] Facoltativo: grafico delle previsioni
- [x] Nessun errore rompe l'interfaccia: ricerca vuota, città inesistente, rete assente, rotta inesistente

---

## ✨ Extra

Oltre alla consegna. Ognuno è un di più: se un servizio esterno non risponde, il suo pannello non c'è e il resto
dell'app funziona.

| Extra | Dove |
|---|---|
| Grafico delle previsioni (il facoltativo della consegna), in SVG fatto a mano | `ForecastChart`, `utils/chart.js` |
| Cielo della pagina secondo il meteo, scena animata (sole, luna, pioggia, neve…), modalità notte | `data/skies.js`, `WeatherScene`, `ThemeToggle` |
| Anteprima delle città preferite col meteo di adesso, nel `Carousel` di react-bootstrap | `WeatherHero` |
| Card con meteo e ora locale, la città più calda e la più fredda, le ricerche recenti salvate nel browser | `Home`, `FavoriteCityCard`, `utils/recent-cities.js` |
| Qualità dell'aria (OpenWeather) con la manopola a pallini | `AirQuality` |
| Raggi UV e radiazione solare (Open-Meteo) col cartello delle radiazioni ottiche | `SolarRadiation` |
| Radioattività per le 5 città preferite (Safecast) col contatore analogico | `Radioactivity`, `data/radiation.js`, il sensore in `data/cities.js` |
| Logo anni '50, claim, rilievo neumorfico e animazioni leggere | `Logo`, `index.css` |
| Test automatici con Vitest e Testing Library, come nelle slide W10-D4 | `*.test.js(x)` |

**Il proxy di Safecast.** Safecast accetta chiamate dal browser solo dal proprio sito (CORS), quindi l'app non
può chiamarlo direttamente. Il browser chiama allora `/safecast/…` sul server di Vite, che la inoltra a
`tt.safecast.org`: è il proxy in `vite.config.js`, attivo con `npm run dev` e `npm run preview`. Su un hosting
statico servirebbe un piccolo server al suo posto; senza, il pannello della radioattività non compare.

**I dati della radioattività** sono indicativi: i sensori Safecast sono volontari e sparsi, e per ogni città
preferita il più vicino è fissato in `data/cities.js` (a Roma è a 408 km, a Londra a 2 km). Il pannello dice
sempre a quanti km è il sensore e la data dell'ultima lettura, che a volte è vecchia di anni.

---

## ✔️ Verifica

- **Test:** `npm test` → 60 test in 13 file, tutti verdi, scritti come nelle slide W10-D4 (`userEvent.setup()`, `vi.spyOn` su `fetch`, `findBy*`). Coprono rotte, home con l'anteprima e i suoi pallini, qualità dell'aria, raggi UV e radioattività (anche quando la loro chiamata fallisce), card col meteo e l'ora locale, ricerche recenti,
  dettaglio con i suoi stati e la scena, ricerca, modalità notte, grafico (anche da tastiera), raggruppamento delle
  previsioni (anche col fuso di Pechino), vento, temperatura, punti del grafico e cieli.
  `fetch` è simulato: i test non usano la chiave.
- **Lint e build:** `npm run lint` senza avvisi, `npm run build` riuscita.
- **axe 4.14** (WCAG 2.2 AA e buone pratiche): 0 violazioni su home (con l'anteprima), dettaglio di Roma e di
  Londra (con le tre misure, il grafico e la scena), Parigi (città non preferita, senza radioattività), città
  inesistente e 404, in modalità chiara e notte, a 360 e a 1440 px: 24 prove.
- **Movimento ridotto:** con `prefers-reduced-motion` la lancetta, i pallini dell'aria, il cartello UV e la scena
  risultano fermi (`animation-name: none`) e pioggia, neve e lampi nascosti, letti dal browser; l'anteprima continua
  a girare, senza dissolvenza.
- **Lighthouse 13.6** (mobile, sulla build):

  | Pagina | Prestazioni | Accessibilità | Buone pratiche | SEO | LCP | CLS |
  |---|---|---|---|---|---|---|
  | Home | 100 | 100 | 100 | 91 | 1,1 s | 0,04 |
  | Dettaglio di Roma | 88 | 100 | 100 | 91 | 3,9 s | 0 |

  Nel dettaglio l'LCP arriva dopo due giri di chiamate (prima le coordinate, poi meteo, previsioni, aria, raggi UV
  e radioattività insieme) sulla rete lenta simulata: la pagina aspetta anche la più lenta delle tre misure in più.
  Prima delle misure era 3,5 s. La SEO perde punti solo per `robots.txt`, che a un esercizio non serve.
- **Stabilità dei test:** 10 esecuzioni di fila senza fallimenti. Un test sul cielo della pagina falliva ogni tanto
  perché leggeva `data-sky` prima che l'effetto lo aggiornasse; ora lo aspetta.
- **Prova con l'API vera:** Pechino di notte (cielo indaco), Roma sera, città inesistente, 404; qualità dell'aria
  e raggi UV veri, e la radioattività dai sensori Safecast di Roma e Londra, attraverso il proxy sia con `npm run dev`
  sia con `npm run preview`. A 360 px nessuna pagina scorre in orizzontale. Gli altri cieli (sereno, nuvoloso, pioggia, temporale, neve, nebbia) provati simulando
  il codice del meteo nella risposta di OpenWeather.
