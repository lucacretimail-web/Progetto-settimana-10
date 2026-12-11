# Design system: App Meteo (Progetto settimana 10, EPICODE)

Le scelte di design dell'app: direzione, colori, icone, font, spazi, viste, testi, movimento e accessibilità. Le scelte tecniche stanno in [Progettazione.md](Progettazione.md), la consegna in [Istruzioni progetto.md](Istruzioni%20progetto.md).

**Decisioni tecniche.** Direzione «il cielo della città», icone Bootstrap Icons, font Bricolage Grotesque.

## Idea

Il fondo della pagina è il cielo della città in quel momento: blu se è sereno, ardesia se piove, indaco di notte, bianco ghiaccio se nevica. Il cielo si ricava dal codice `icon` di OpenWeather (es. `10d`): le due cifre dicono la condizione, la lettera se è giorno (`d`) o notte (`n`).

L'elemento forte è uno solo: la temperatura, enorme e in peso leggero. Il materiale dell'app è il **rilievo neumorfico**: card, campi e pulsanti sono fatti dello stesso colore del cielo e ne emergono, o ci affondano, con una luce e un'ombra morbide (vedi «Rilievo»). Tutto il resto è sobrio:
- niente sfumature e niente ombre portate: le sole ombre sono quelle del rilievo;
- niente etichette in maiuscolo;
- niente frecce nei pulsanti;
- pochi movimenti, ognuno col suo motivo: il cambio di cielo, il fulmine accanto a un errore, l'anteprima delle città nella home e gli elementi del meteo (vedi «Movimento»).

L'app ha anche una **modalità notte**, che si attiva con un pulsante nell'header e scurisce ogni cielo (vedi «Modalità notte»).

## Scelte UI

Come appare l'app: colori, icone, caratteri, spazi, rilievo e movimento.

### Cieli

Ogni cielo è un insieme di token, attivato da `data-sky="<cielo>"` sulla radice del layout. Il contrasto è calcolato con la formula WCAG sul fondo del cielo, e tutti i valori superano 4,5:1 (livello AA per il testo normale).

| Cielo | Codici OpenWeather | `--sky-bg` | `--sky-ink` (contrasto) | `--sky-ink-muted` (contrasto) |
|---|---|---|---|---|
| `clear-day`, sereno | 01d, 02d | `#1E5FA6` | `#FFFFFF` (6,48) | `#D6E6F7` (5,09) |
| `cloudy-day`, nuvoloso | 03d, 04d | `#56677A` | `#FFFFFF` (5,81) | `#E3E9EF` (4,75) |
| `night`, notte | 01n, 02n, 03n, 04n | `#1A1F45` | `#FFFFFF` (15,84) | `#C9CCEA` (10,04) |
| `rain`, pioggia | 09, 10 | `#34495E` | `#FFFFFF` (9,29) | `#CBD6E1` (6,30) |
| `storm`, temporale | 11 | `#2B2640` | `#FFFFFF` (14,44) | `#D4CFE6` (9,54) |
| `snow`, neve | 13 | `#E9EFF4` | `#16222E` (13,91) | `#3F4E5C` (7,38) |
| `mist`, nebbia | 50 | `#C9CFD4` | `#16222E` (10,26) | `#3A4550` (6,22) |
| `base` | home, 404, caricamento, errori; crema carta vecchia | `#ECE4D0` | `#16222E` (12,73) | `#4A5866` (5,76) |

- **Token derivati**, uguali per ogni cielo. Superfici, bordi e rilievo seguono il cielo da soli, senza colori in più:
  - `--sky-line`, l'inchiostro al 25%: separatori;
  - `--sky-line-strong`, l'inchiostro al 60%: il contorno del campo di ricerca, almeno 3:1 su ogni cielo (il minimo è 3,23, su `cloudy-day`);
  - `--neu-light` e `--neu-dark`: le due ombre del rilievo, vedi «Rilievo».
- **Bootstrap:** `--bs-body-color`, `--bs-secondary-color` e `--bs-border-color` puntano ai token del cielo, su `.app`. Pulsanti e campo di ricerca non usano `.btn` e `.form-control` ma classi proprie (`.neu-button`, `.search-bar__input`); l'`Alert` della ricerca prende i colori dalle sue variabili `--bs-alert-*`. Al posto di `data-bs-theme` c'è `color-scheme` (chiaro su `snow`, `mist`, `base`; scuro sugli altri e in modalità notte), che basta ai controlli del browser.
- **Il cambio di cielo si anima** perché `--sky-bg`, `--sky-ink` e `--sky-ink-muted` sono registrate con `@property` come `<color>`: la transizione sta su `.app` e tutto quello che ne deriva (fondo, testo, rilievo) cambia insieme.
- **Pioggia, temporale, neve e nebbia** hanno lo stesso cielo di giorno e di notte: è la condizione a dare il colore, non l'ora.
- **La tabella codice → cielo e icona** sta una volta sola, in `src/data/skies.js`: una tabella al posto di una catena di `if`.

#### Modalità notte

Un pulsante nell'header mette `data-theme="dark"` su `<html>`. In modalità notte ogni cielo prende la sua versione notturna: quelli chiari o medi diventano scuri, e anche `night`, `rain` e `storm`, già scuri, scuriscono ancora, così il pulsante cambia sempre la pagina (prima restavano uguali, e di sera, quando quasi ogni città ha il cielo `night`, il pulsante sembrava rotto). Il cielo continua a dire il tempo che fa, solo più scuro.

| Cielo | `--sky-bg` | `--sky-ink` (contrasto) | `--sky-ink-muted` (contrasto; sull'inchiostro al 10%) |
|---|---|---|---|
| `clear-day` | `#174A82` | `#FFFFFF` (8,98) | `#CFE0F2` (6,67; 5,13) |
| `cloudy-day` | `#3B4857` | `#FFFFFF` (9,33) | `#D5DDE5` (6,80; 5,11) |
| `snow` | `#2C3844` | `#F1F5F8` (10,91) | `#C2CDD8` (7,41; 5,52) |
| `mist` | `#3B424A` | `#F2F4F6` (9,23) | `#CCD2D8` (6,67; 5,04) |
| `base` | `#121821` | `#E9EEF3` (15,27) | `#A7B3C0` (8,36; 6,49) |
| `night` | `#10132E` | `#FFFFFF` (18,19) | `#C9CCEA` (11,53; 8,81) |
| `rain` | `#243341` | `#FFFFFF` (12,92) | `#CBD6E1` (8,77; 6,42) |
| `storm` | `#1C1929` | `#FFFFFF` (17,21) | `#D4CFE6` (11,36; 8,49) |

- **Nel CSS** la versione notturna sta dentro il blocco del suo cielo: `[data-sky="snow"] { …; [data-theme="dark"] & { … } }`.
- **Rilievo:** in modalità notte i cieli chiari usano le ombre dei cieli scuri (`color-scheme: dark`).
- **Prima visita:** la modalità segue l'impostazione del sistema (`prefers-color-scheme`).
- **Scelta salvata:** se la persona usa il pulsante, la scelta si salva nel `localStorage` (chiave `meteo-theme`) e vale alle visite dopo. Se il `localStorage` non è disponibile, l'app funziona lo stesso e la scelta dura fino alla chiusura della pagina.

### Icone

Bootstrap Icons (`bootstrap-icons`), come font: `<i class="bi bi-sun" aria-hidden="true">`. Prendono il colore del testo (`currentColor`), quindi stanno bene su ogni cielo. Sono sempre `aria-hidden`: il significato lo porta il testo scritto accanto (la descrizione del meteo, «Umidità», «Vento»).

| Codice | Condizione | Giorno | Notte |
|---|---|---|---|
| 01 | sereno | `bi-sun` | `bi-moon-stars` |
| 02 | poco nuvoloso | `bi-cloud-sun` | `bi-cloud-moon` |
| 03 | nuvoloso | `bi-cloud` | `bi-cloud` |
| 04 | coperto | `bi-clouds` | `bi-clouds` |
| 09 | rovesci | `bi-cloud-drizzle` | `bi-cloud-drizzle` |
| 10 | pioggia | `bi-cloud-rain` | `bi-cloud-rain` |
| 11 | temporale | `bi-cloud-lightning-rain` | `bi-cloud-lightning-rain` |
| 13 | neve | `bi-cloud-snow` | `bi-cloud-snow` |
| 50 | nebbia | `bi-cloud-fog2` | `bi-cloud-fog2` |

**Icone dell'interfaccia:**
- `bi-search`: Cerca;
- `bi-droplet`: Umidità;
- `bi-wind`: Vento;
- `bi-lightning-charge-fill`: il fulmine accanto ai messaggi d'errore;
- `bi-arrow-clockwise`: Riprova;
- `bi-moon` / `bi-moon-fill`: il pulsante della modalità notte, spenta / accesa.

Tutti i nomi sono controllati in `bootstrap-icons/icons/`.

### Tipografia

- **Font:** Bricolage Grotesque Variable, in locale con `@fontsource-variable/bricolage-grotesque`, solo il sottoinsieme latino e `font-display: swap`; ripiego `system-ui, sans-serif`. Una famiglia sola per tutto: con gli assi del peso, della larghezza e della dimensione ottica fa il testo, le cifre grandi e l'insegna del logo. Si importa `standard.css`, il file con tutti e tre gli assi (131 KB contro i 77 di `opsz.css`, che non ha la larghezza), perché la scritta «Meteo» del logo è stretta (`font-stretch: 75%`).
- **Scala** (la scala classica di Bringhurst, in rem):

| Uso | Dimensione | Peso |
|---|---|---|
| Note (data, paese, didascalie) | 0,875 | 400 |
| Testo | 1 | 400 |
| Nome della città nelle card, giorno delle previsioni | 1,125 | 600 |
| Titoli h2 | 1,5 | 600 |
| Titolo h1 (nome della città, titoli di home e 404) | 2,25 sul telefono, 3 da 768 px | 600 |
| Temperatura attuale | `clamp(6rem, 22vw, 11rem)` | 200, dimensione ottica al massimo |

- **Le cifre grandi e leggere** della temperatura sono l'elemento riconoscibile dell'app. Il grassetto 700 non si usa.
- **Cifre tabellari** (`font-variant-numeric: tabular-nums`) su temperature, umidità e vento, così le colonne delle previsioni restano allineate. Allo Step 6 va verificato che il font le abbia; senza, le cifre restano proporzionali e il risultato è comunque accettabile.
- **Interlinea:** 1,5 nel testo, 1,1 nei titoli, 1 nella temperatura.
- **Righe** di 60 caratteri al massimo.
- **Tutto allineato a sinistra**, anche nella 404 e negli stati d'errore: nessun testo centrato.

### Spazi, forme, griglia

- **Spazi:** `--space-1` … `--space-8` = 4, 8, 12, 16, 24, 32, 48, 64 px. Tutti i margini e le spaziature vengono da qui.
- **Raggi:** due soli, ognuno col suo ruolo:
  - 20 px (`--radius-panel`) per card e pannelli: il rilievo vuole angoli morbidi;
  - 999 px (`--radius-pill`) per campo di ricerca e pulsanti.
- **Superfici:** card, pannelli, campo e pulsanti hanno il fondo del cielo (`--sky-bg`) e se ne staccano solo col rilievo. Il fondo pieno copre gli elementi del meteo che passano dietro, così il testo dentro tiene il contrasto; e siccome `--sky-bg` è registrata con `@property`, cambia insieme alla pagina.
- **Contenitore:** `max-width: 72rem`. Margini laterali di 16 px fino a 576 px, poi 32 px.
- **Punti di rottura:** quelli di Bootstrap, 576, 768, 992 e 1200 px. La pagina si prova a 360 e a 1440 px.

### Rilievo (neumorphism)

Ogni elemento è modellato nel cielo stesso, come gomma: l'effetto vuole sembrare morbido e tattile, non un disegno piatto con un'ombra sotto. La luce arriva da in alto a sinistra: ogni elemento ha una luce chiara sopra a sinistra (`--neu-light`) e un'ombra scura sotto a destra (`--neu-dark`). Le due ombre si ricavano dal colore del cielo con `color-mix()`, quindi cambiano da sole con il cielo e con la modalità notte.

Tre cose fanno l'effetto **gonfio da sotto** (Luca, 11/12/2026, su un riferimento in cui i bottoni piccoli sembrano uscire dal fondo):
- **Superficie a cuscino:** il fondo degli elementi in rilievo è un gradiente radiale (`--neu-surface`): la luce tonda (`--neu-hi`) in alto a sinistra, il colore del cielo a metà e, verso il lato dell'ombra, il cielo appena scurito (`--neu-lo`). Il bordo sfuma nel fondo, quindi la forma la danno solo le ombre, come se il fondo stesso si sollevasse. Quando l'elemento è premuto o affondato (campo, avviso, modalità notte accesa) la superficie diventa concava, col gradiente diagonale rovesciato (`--neu-surface-pressed`).
- **Nessun filo sugli spigoli:** il filo di luce di 1 px che c'era prima (`--neu-rim`) disegnava il bordo e toglieva l'effetto gonfio; al suo posto due voci interne vuote (`--neu-no-inset`), che tengono le quattro voci nello stesso ordine del premuto.
- **Ombre morbide:** grandi e sfumate (12 px di distanza, 28 di sfocatura), così l'elemento esce dal fondo invece di starci appoggiato.
- **Ombra delle forme disegnate in SVG** (`--neu-drop-shadow`): l'ingranaggio del logo, il cartello UV e le zone del contatore usano le stesse due ombre come `filter: drop-shadow()`, che segue il disegno; `box-shadow` seguirebbe il riquadro.
- **Luce dei cieli chiari al 40% di bianco, cuscino al 35%** (Luca, 11/12/2026: prima «le ombre delle card sono troppo bianche», poi «c'è proprio un alone bianco sopra»): all'80% e al 62% sul crema la luce diventava un alone bianco staccato dal fondo, sotto il 30% gli elementi si appiattiscono. Nei riferimenti neumorfici la luce è una tinta appena più chiara del fondo, non il bianco.

| Tema del cielo | `--neu-light` | `--neu-dark` | `--neu-hi` | `--neu-lo` |
|---|---|---|---|---|
| Chiaro (`snow`, `mist`, `base`) | cielo + bianco 40% | cielo + nero 18% | cielo + bianco 35% | cielo + nero 4% |
| Scuro (tutti gli altri, e ogni cielo in modalità notte) | cielo + bianco 12% | cielo + nero 45% | il cielo (0%) | cielo + nero 12% |

- **Perché sui cieli scuri `--neu-hi` è il cielo stesso:** schiarirlo abbasserebbe il contrasto del testo bianco, che su `cloudy-day` è già al minimo (4,75:1). Così il gradiente scurisce soltanto e il contrasto sale.
- **Perché il cielo `base` è il crema `#ECE4D0`:** dà il tono anni '50 del logo (scelto da Luca l'11/12/2026 al posto del grigio azzurro `#E3E8EE`), ed è medio-chiaro: su un fondo quasi bianco la luce del rilievo non si vede e tutto sembra piatto. Il contrasto peggiore resta AA: testo secondario sul lato scuro del gradiente, 5,28:1.

Nel CSS ogni coppia è una formula sola, `color-mix(in srgb, var(--sky-bg), white var(--neu-light-amount))` e simili, su `.app`; il blocco dei cieli chiari cambia le quattro percentuali, e in modalità notte le riporta a quelle dei cieli scuri.

**Tre livelli**, come token di `box-shadow`. Tutti hanno quattro voci nello stesso ordine (due interne, due esterne, trasparenti dove non servono), così il passaggio da sollevato a premuto si anima invece di scattare:

| Token | Ombra | Dove |
|---|---|---|
| `--neu-raised` | `--neu-no-inset`, `12px 12px 28px var(--neu-dark), -12px -12px 28px var(--neu-light)`; al passaggio del mouse 16/36 px | card delle città preferite, card delle previsioni (desktop), pannello dei dati (`<dl>`), pannello della qualità dell'aria, pannello della lista delle previsioni (telefono) |
| `--neu-raised-sm` | `--neu-no-inset`, `8px 8px 18px var(--neu-dark), -8px -8px 18px var(--neu-light)` | pulsanti: Cerca, Riprova, modalità notte spenta; le ricerche recenti della home, che sono link e si premono come loro; il disco al centro della manopola dell'aria |
| `--neu-inset` | `inset 5px 5px 10px var(--neu-dark), inset -5px -5px 10px var(--neu-light)`, con la superficie concava | campo di ricerca, `Alert` degli errori, pulsante premuto, modalità notte accesa; la vasca dei pannelli delle misure (aria e raggi UV); la vasca del 76 nel logo, con ombre di 2 px |

- **Il rilievo racconta lo stato:**
  - un pulsante premuto affonda (`--neu-inset`) e torna su quando si rilascia;
  - il pulsante della modalità notte resta affondato finché la modalità è accesa, come un interruttore. La stessa informazione la porta `aria-pressed`.
- **Cosa resta piatto:**
  - testi, temperatura e logo, che sta direttamente sullo sfondo, senza placca (Luca, 11/12/2026);
  - le righe dentro il pannello delle previsioni, separate da `--sky-line`.

  Il rilievo va solo sulle cose che si toccano o che raccolgono dati: se tutto emerge, niente emerge.
- **Niente rilievo sul testo:** nessuna `text-shadow`, perché sui cieli colorati abbasserebbe la leggibilità.

### Elementi del meteo (scena)

Dietro al dettaglio della città, il cielo si popola secondo il tempo che fa. È uno strato fisso (`WeatherScene`), decorativo e nascosto agli screen reader: il tempo lo dicono già icona e descrizione.

| Cielo | Elementi |
|---|---|
| `clear-day` | sole |
| `cloudy-day` | sole più tenue, dietro alle nuvole |
| `night` | luna (una falce) e stelle che brillano |
| `rain` | nuvole e pioggia |
| `storm` | nuvole, pioggia e lampi |
| `snow` | nuvole e neve |
| `mist` | bande di nebbia |
| `base` | niente |

- **Colori:** tutto nell'inchiostro del cielo, a bassa opacità (nuvole al 6%, pioggia al 35%, neve al 45%, nebbia al 10%), tranne il sole, `--scene-sun` `#FFD66B`: un colore fuori dai cieli, decorativo (gli altri sono i tre della qualità dell'aria).
- **Posizione:** sole e luna in alto a destra, dove non c'è testo; pannelli e card hanno il fondo pieno, quindi la scena non passa mai dietro ai dati.
- **Particelle:** posizioni e ritardi ricavati dall'indice, non a caso: ogni render dà lo stesso disegno.

### Movimento

- **Il cambio di cielo:** cambiando città o modalità, il fondo passa da un cielo all'altro con una transizione di 600 ms, `ease-out`, sui colori registrati del cielo (`@property`): fondo, testo e rilievo cambiano insieme. È il movimento che racconta l'idea dell'app.
- **Il fulmine:** scocca una volta, in 500 ms, quando compare un errore (vedi «Il fulmine degli errori»). Risponde a un fatto, non decora.
- **L'anteprima delle città (home):** le cinque città preferite in dissolvenza (0,6 s, quella del Carousel di Bootstrap), una ogni 3 s, ognuna con la sua scena.
- **La scena (dettaglio):** il sole respira, la luna galleggia, le stelle brillano, nuvole e nebbia scorrono piano, pioggia e neve cadono, i lampi accendono lo schermo due volte ogni 7 s. Solo `transform` e `opacity`.
- **Le misure (dettaglio):** movimenti continui e lenti, chiesti da Luca l'11/12/2026, solo `transform` e `opacity`:
  - la lancetta del contatore della radioattività trema attorno alla lettura come un contatore vero: scatti irregolari verso l'alto fino a 2° e in giù al più di 0,6°, in un giro di 2,6 s (`--duration-jitter`); ruota attorno al perno, sommandosi all'angolo della lettura;
  - i pallini accesi della manopola dell'aria respirano: l'opacità scende a 0,55 e torna, in 2,4 s (`--duration-pulse`);
  - il cartello dei raggi UV pulsa: cresce del 5% e torna, negli stessi 2,4 s.
- **Pressione:** un pulsante o una card premuti passano a `--neu-inset` in 150 ms e tornano su al rilascio. Risponde al gesto di chi usa l'app.
- **Hover:**
  - card: il rilievo cresce di poco, l'ombra da 8 a 10 px, in 150 ms;
  - le righe delle previsioni non hanno hover: non sono cliccabili.

  Niente comparse allo scorrimento.
- **Con `prefers-reduced-motion: reduce`** tutto si ferma: il cielo cambia di colpo, il fulmine compare fermo, pressione e hover cambiano il rilievo senza animazione, la dissolvenza dell'anteprima diventa uno stacco (ma il giro continua: il Carousel di Bootstrap non lo ferma), nella scena restano fermi sole, luna, stelle, nuvole e nebbia, mentre pioggia, neve e lampi spariscono; lancetta, pallini e cartello delle misure restano fermi.

## Scelte UX

Come si usa l'app: viste e stati, testi, accessibilità.

### Viste

#### Header (in tutte le viste)

Il **logo** a sinistra, direttamente sullo sfondo e senza placca, come gli altri elementi del cielo: è il link alla home, col nome «StazioneMeteo76» per gli screen reader (`aria-label`). È un'insegna anni '50, originale (non riprende loghi o personaggi esistenti), in `Logo.jsx`:
- la **scritta** su due righe: «STAZIONE» piccola e spaziata, «METEO» grande, peso 800 e stretta (larghezza del font al 75%);
- l'**ingranaggio** da 56 px con dieci denti, pieno nell'inchiostro del cielo: scuro sul chiaro, bianco sul notte. Con la superficie gommata si confondeva col fondo, bianco su bianco e scuro su scuro. Le due ombre del rilievo lo sollevano come `drop-shadow`, che segue i denti; al centro una vasca affondata di 30 px, come quella delle misure, col «76» dentro.

A destra la ricerca a pillola: A destra la ricerca a pillola:
- un campo con etichetta «Cerca una città», nascosta alla vista ma letta dagli screen reader (`visually-hidden`), e lo stesso testo come segnaposto;
- il pulsante «Cerca» con `bi-search`;
- in fondo, il pulsante tondo della modalità notte: 44 × 44 px, solo l'icona (`bi-moon` spenta, `bi-moon-fill` accesa), con l'etichetta «Modalità notte» per gli screen reader e `aria-pressed` che dice se è accesa.

Sotto i 576 px la ricerca va a capo e prende tutta la larghezza, mentre il pulsante della luna resta sulla prima riga, accanto al nome. Il messaggio d'errore della ricerca compare sotto il campo, col fulmine.

```
Telefono (360)                     Desktop (1440)
┌──────────────────────────┐       ┌──────────────────────────────────────────────────┐
│ StazioneMeteo76       (☾)│       │ StazioneMeteo76 [ Cerca una città ][ Cerca ] (☾) │
│ [Cerca una città] [Cerca]│       │                 ϟ Nessuna città si chiama…       │
└──────────────────────────┘       └──────────────────────────────────────────────────┘
```

#### Home (cielo `base`)

- In cima l'**anteprima delle città**: un pannello in rilievo (alto da 16 a 24 rem) dove le cinque città preferite si alternano in dissolvenza, una ogni 3 s, col **meteo di adesso**: il loro cielo, la loro scena (sole, luna e stelle, nuvole, pioggia, neve…), nome e paese in alto, temperatura grande e condizioni in basso. Ogni città è un link al suo dettaglio.
- Sotto il pannello, a destra, cinque **pallini** per scegliere la città (pulsanti da 24 px, «Mostra Roma»… per gli screen reader, `aria-current` su quella mostrata). È il `Carousel` di react-bootstrap: il giro non si ferma mai (`pause={false}`: con la pausa al passaggio del mouse l'anteprima, grande com'è, sembrava bloccata), le frecce della tastiera cambiano città, e le città nascoste non si raggiungono col tasto Tab.
- In cima, sopra l'anteprima, il **claim** come titolo h1: «La stazione meteo delle anomalie», a 1,5 rem (più piccolo del titolo di una pagina, perché l'elemento forte resta l'anteprima). Davanti c'è il nome dell'app solo per gli screen reader, che leggono «StazioneMeteo76: La stazione meteo delle anomalie». Nome e claim stanno in `src/data/app.js`.
- Sotto l'anteprima la data di oggi, «venerdì 11 dicembre» (`Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })`), e sotto ancora la **più calda e la più fredda adesso** fra le preferite: «Più calda adesso: Roma, 11°» con `bi-thermometer-sun`, «Più fredda adesso: Mosca, −9°» con `bi-thermometer-snow`. Testo piccolo nell'inchiostro secondario; non compare finché non arrivano almeno due città, né se fanno tutte gli stessi gradi.
- h2 «Città preferite» e le 5 card, tutte un link e alte uguali nella riga:
  - in alto il nome della città e, a destra sulla stessa linea, la sua **ora locale** («04:39»), in cifre tabellari, con «ora locale» per gli screen reader; si aggiorna da sola;
  - sotto, il paese;
  - in fondo il **meteo di adesso**: la temperatura (2,25 rem, peso 200, come la temperatura grande ma più piccola) e sotto icona e condizioni. Sono gli stessi dati dell'anteprima: nessuna chiamata in più. Finché non arrivano, o se la chiamata di una città fallisce, la card mostra solo nome e paese.
- h2 «Ricerche recenti», solo se ce ne sono: le ultime 5 città trovate con la ricerca, la più recente prima, come pillole in rilievo che vanno a capo, ognuna un link al dettaglio. Si salvano nel `localStorage` (chiave `meteo-recenti`); senza `localStorage` la sezione non compare.
- Griglia: 1 colonna a 360 px, 2 da 576, 3 da 992, 5 da 1200.

```
Telefono                           Desktop
┌──────────────────────────┐       ┌───────────────────────────────────────────────┐
│ [ anteprima città ]  ●○○ │       │ [ anteprima delle città, in dissolvenza ] ●○○ │
│ venerdì 11 dicembre      │       │ venerdì 11 dicembre                           │
│                          │       │                                               │
│ Città preferite          │       │ Città preferite                               │
│ ┌──────────────────────┐ │       │ ┌───────┐┌───────┐┌───────┐┌───────┐┌───────┐ │
│ │ Roma                 │ │       │ │ Roma  ││Londra ││ Mosca ││Pechino││New York│ │
│ │ Italia               │ │       │ │ Italia││Regno U││Russia ││ Cina  ││Stati U│ │
│ └──────────────────────┘ │       │ └───────┘└───────┘└───────┘└───────┘└───────┘ │
│ ┌──────────────────────┐ │       └───────────────────────────────────────────────┘
│ │ Londra               │ │
│ │ Regno Unito          │ │
│ └──────────────────────┘ │
│ …                        │
└──────────────────────────┘
```

#### Dettaglio città (cielo della città)

- h1 col nome della città e, accanto in piccolo, il paese.
- Una riga con l'icona e la descrizione («pioggia leggera»).
- La temperatura attuale, enorme.
- Un `<dl>` con Minima, Massima, Umidità (`bi-droplet`) e Vento (`bi-wind`). Il vento è in km/h e in nodi, «18 km/h (10 nodi)». OpenWeather lo dà in m/s; la conversione (× 3,6 per i km/h, × 1,944 per i nodi, arrotondati all'intero) sta in `src/utils/wind.js`.
- h2 «Qualità dell’aria», un pannello in rilievo:
  - al centro la **manopola**: una vasca rotonda affondata (13 rem) con tre anelli di pallini, uno ogni 10°; partendo dall'alto, in senso orario, sono accesi (inchiostro pieno) quelli fino al livello, gli altri restano spenti (`--sky-line`). Nel mezzo un disco in rilievo col livello, «2» grande e leggero e sotto «su 5». L'indice è quello di OpenWeather, da 1 a 5: a livello 2 si accendono due quinti dell'anello;
  - a destra il livello in parole («Discreta», 1,5 rem) e il consiglio per la salute; sotto, piccola, la fonte: «Indice di OpenWeather, da 1 (buona) a 5 (pessima)»;
  - a sinistra PM2.5, PM10 e ozono in µg/m³, arrotondati;
  - sotto i 768 px tutto in colonna: manopola, livello e consiglio, poi i tre valori su una riga;
  - **pallini accesi e numero si colorano secondo il livello** (richiesta di Luca, 11/12/2026): verde per 1–2, ambra per 3, rosso per 4–5. Il tono sta in `AIR_LEVELS` (`good`, `moderate`, `bad`) e diventa la classe `air-quality__dial--<tono>`. Il colore non è l'unico segnale: ci sono anche la parola e il numero. Due serie, perché il colore deve staccarsi dal cielo di almeno 3:1 (grafica e testo grande):

    | Tono | Cieli scuri e medi, e ogni cielo in modalità notte | Cieli chiari (`snow`, `mist`) |
    |---|---|---|
    | `--level-good` (1–2) | `#7EF0A8` (minimo 4,12 su `cloudy-day`) | `#17663A` (4,01 su `mist`) |
    | `--level-moderate` (3) | `#FFD166` (4,03) | `#7A4F00` (4,08) |
    | `--level-bad` (4–5) | `#FFB0A8` (3,33) | `#A61C1C` (4,28) |

    Sui cieli scuri il rosso tira al salmone: un rosso più acceso sul cielo nuvoloso scende sotto 3:1;
  - se la chiamata dell'aria fallisce, il pannello non c'è e il resto del dettaglio si vede lo stesso.
- h2 «Raggi UV e radiazione solare», lo stesso pannello (`GaugePanel`, in comune con l'aria):
  - nella vasca il **cartello** di pericolo per le radiazioni ottiche (il pittogramma ISO 7010 W027, ridisegnato a mano): un triangolo gommato in rilievo col bordo spesso e, dentro, un sole a 16 punte con un anello vuoto al centro. Bordo e sole prendono il colore del livello, come la manopola dell'aria: verde per «basso», ambra per «moderato», rosso da «alto» in su;
  - a destra il livello della scala UV dell'OMS (Basso, Moderato, Alto, Molto alto, Estremo) col consiglio; il livello è quello del **massimo di oggi**, perché di notte l'indice di adesso è sempre 0; sotto la fonte, «Scala UV dell'OMS; dati di Open-Meteo»;
  - a sinistra UV adesso, UV massimo oggi (con un decimale, alla italiana) e radiazione solare in W/m²;
  - se la chiamata fallisce, il pannello non c'è e il resto del dettaglio si vede lo stesso.
- h2 «Radioattività», solo per le 5 città preferite, lo stesso pannello:
  - nella vasca un **contatore analogico** (disegnato da noi, nello spirito dei contatori Geiger d'epoca): arco di 240° concentrico alla vasca, che ne segue il bordo, col perno della lancetta al centro del cerchio; fondo scala 1,5 µSv/h diviso in tre zone, verde fino a 0,3 (il fondo naturale), gialla fino a 1, rossa oltre. Le zone hanno i colori dei livelli, come la manopola dell'aria e il cartello UV (una prova a colori pieni con bordo e riflesso «stonava», Luca 11/12/2026): segmenti con le punte tonde, uno stacco di 6° per parte fra l'uno e l'altro e le due ombre del rilievo, come il cartello; tacche e numeri a 0, 0,3, 1 e 1,5; lancetta nell'inchiostro e perno in rilievo; sotto, «µSv/h»;
  - a destra il livello (Normale, Elevata, Alta) col consiglio e, sotto, l'**avviso**: «Sensore volontario Safecast a 408 km; ultima lettura: 8 luglio 2025. Non è una misura della città né di oggi; valore indicativo, convertito dai colpi al minuto.» I sensori sono sparsi (a Roma il più vicino è a 408 km, a Pechino a 950) e alcuni sono fermi da anni: l'avviso lo dice sempre;
  - a sinistra dose in µSv/h, colpi al minuto e data dell'ultima lettura;
  - una lettura di 0 è valida (Luca, 11/12/2026): il livello è normale.
- h2 «Prossimi giorni»:
  - da 768 px, 5 colonne con giorno, icona, massima e minima;
  - sotto i 768 px, una lista a righe: giorno a sinistra, poi icona, minima e massima a destra. Su un telefono una riga per giorno si legge meglio di card che vanno a capo.

```
Telefono                           Desktop
┌──────────────────────────┐       ┌───────────────────────────────────────────────┐
│ Londra  Regno Unito      │       │ Londra  Regno Unito                           │
│ ☂ pioggia leggera        │       │ ☂ pioggia leggera                             │
│                          │       │                                               │
│ 14°                      │       │ 14°                                           │
│                          │       │                                               │
│ Minima 9°   Massima 15°  │       │ Minima 9°  Massima 15°  Umidità 82%           │
│ Umidità 82%              │       │ Vento 18 km/h (10 nodi)                       │
│ Vento 18 km/h (10 nodi)  │       │                                               │
│                          │       │ Prossimi giorni                               │
│ Prossimi giorni          │       │ ┌───────┐┌───────┐┌───────┐┌───────┐┌───────┐ │
│ sabato    ☂   8°   15°   │       │ │sabato ││domenica│ lunedì││martedì││mercol.│ │
│ domenica  ☁   7°   12°   │       │ │  ☂    ││  ☁    ││  ☀    ││  ☀    ││  ☂    │ │
│ lunedì    ☀   5°   11°   │       │ │15° 8° ││12° 7° ││11° 5° ││13° 6° ││10° 6° │ │
│ …                        │       │ └───────┘└───────┘└───────┘└───────┘└───────┘ │
└──────────────────────────┘       └───────────────────────────────────────────────┘
```

#### Stati del dettaglio (cielo `base`)

| Stato | Titolo (h1) | Testo | Azione |
|---|---|---|---|
| Caricamento | — | spinner e «Carico il meteo di Londra…» | — |
| Città non trovata | ϟ Nessuna città si chiama «xqzwv» | Controlla il nome o cercane un'altra. | link «Torna alla home» |
| Errore di rete o del servizio | ϟ Il servizio meteo non risponde | Controlla la connessione e riprova. | pulsante «Riprova» (`bi-arrow-clockwise`) |

**Il fulmine degli errori:**
- **Dove:** `bi-lightning-charge-fill` compare a sinistra di ogni messaggio d'errore: nell'`Alert` della ricerca, alto quanto il testo, e accanto all'h1 degli stati d'errore, alto quanto il titolo.
- **Colore:** `--sky-ink`, come il testo. Il fulmine non introduce un colore nuovo.
- **Animazione:** quando l'errore appare, il fulmine «scocca». È una sequenza di `opacity` di 500 ms (0 → 1 → 0,3 → 1) con una piccola discesa (`translateY` da −4 px a 0), solo la prima volta che il messaggio compare.
- **Accessibilità:** è `aria-hidden`, perché il messaggio lo porta il testo.

#### Pagina 404 (cielo `base`)

- h1 «Questa pagina non esiste».
- Testo «L'indirizzo non corrisponde a nessuna pagina dell'app.».
- Due link: «Torna alla home» e «Meteo di Roma».

### Testi

Tutti i testi dell'interfaccia sono in italiano, con la maiuscola solo all'inizio e verbi attivi. Un'azione ha lo stesso nome in tutto il flusso: il pulsante «Cerca» cerca, il pulsante «Riprova» riprova. Gli errori dicono cosa è successo e cosa fare, senza scuse.

| Dove | Testo |
|---|---|
| Header | Logo: STAZIONE METEO e 76 nell'ingranaggio; per gli screen reader «StazioneMeteo76» |
| Campo di ricerca (etichetta e segnaposto) | Cerca una città |
| Pulsante di ricerca | Cerca |
| Ricerca, città inesistente | Nessuna città si chiama «…». Controlla il nome. |
| Ricerca, errore | Il servizio meteo non risponde. Riprova tra poco. |
| Home, titoli | La stazione meteo delle anomalie (con «StazioneMeteo76:» davanti per gli screen reader) · Città preferite · Ricerche recenti |
| Home, estremi | Più calda adesso: Roma, 11° · Più fredda adesso: Mosca, −9° |
| Card, ora locale (per gli screen reader) | ora locale 04:39 |
| Anteprima (per gli screen reader) | Il meteo adesso nelle città preferite · Mostra Roma · Mostra Londra… |
| Grafico | Andamento delle temperature · Massima 13° · Minima 4° · «sabato: massima 13°, minima 7°» (per gli screen reader) |
| Dettaglio, dati | Minima · Massima · Umidità · Vento |
| Dettaglio, radioattività | Radioattività · Normale / Elevata / Alta col consiglio (`src/data/radiation.js`) · Dose · Colpi al minuto · Ultima lettura · l'avviso su sensore, distanza e data · «Dose 0,08 µSv/h: normale» (per gli screen reader) |
| Dettaglio, raggi UV | Raggi UV e radiazione solare · Basso / Moderato / Alto / Molto alto / Estremo, ognuno col suo consiglio (`src/data/solar.js`) · UV adesso · UV massimo oggi · Radiazione solare · Scala UV dell'OMS; dati di Open-Meteo · «Indice UV massimo di oggi 2,6: moderato» (per gli screen reader) |
| Dettaglio, qualità dell'aria | Qualità dell’aria · Buona / Discreta / Moderata / Scarsa / Pessima, ognuna col suo consiglio (`src/data/air-quality.js`) · PM2.5 · PM10 · Ozono · Indice di OpenWeather, da 1 (buona) a 5 (pessima) · «Indice 2 su 5: discreta» (per gli screen reader) |
| Vento | 18 km/h (10 nodi) |
| Pulsante della modalità notte (per gli screen reader) | Modalità notte |
| Dettaglio, previsioni | Prossimi giorni |
| Caricamento | Carico il meteo di … |
| Città non trovata, errore di rete, 404 | vedi le tabelle delle viste sopra |
| Link | Torna alla home · Meteo di Roma |
| Pulsante d'errore | Riprova |

(In questa tabella il punto in mezzo separa testi diversi; nell'interfaccia non compare.)

### Accessibilità

- **Contrasti:** quelli delle tabelle dei cieli, normali e notturni, tutti sopra 4,5:1. Card e pannelli hanno il fondo del cielo, quindi il testo dentro ha lo stesso contrasto. Verificati con axe allo Step 6 nelle due modalità: 0 violazioni.
- **Contorni dei controlli:** il punto debole del neumorphism è che un controllo fatto solo d'ombra si distingue poco (WCAG 1.4.11 chiede 3:1 per i contorni dei componenti). Per questo:
  - il campo di ricerca ha anche un bordo di 1 px in `--sky-line-strong`, almeno 3:1 su ogni cielo;
  - i pulsanti hanno sempre un testo («Cerca», «Riprova») o, quello della luna, un'icona a pieno contrasto;
  - le card sono riconoscibili dal testo: il nome della città è il link.
- **Focus:** `outline` di 3 px in `--sky-ink` a 2 px di distanza, su link, pulsanti e campo; l'anello azzurro di Bootstrap si toglie, perché su alcuni cieli quasi non si vede.
- **Bersagli** alti almeno 44 px: campo, pulsanti e card. I link di testo («Torna alla home») rientrano nell'eccezione WCAG per i link dentro una frase.
- **Errori:** l'`Alert` ha `role="alert"` e il fulmine, così lo stato non si segna solo col colore.
- **Modalità notte:** il pulsante ha il nome «Modalità notte» e `aria-pressed="true|false"`. Lo stato lo dice l'attributo, non l'icona che cambia.
- **Struttura:** un solo h1 per vista, titoli in ordine; `lang="it"`. Le card sono link (`<a>`, portano altrove); «Cerca», «Riprova» e la modalità notte sono `<button>`.
- **Icone** sempre `aria-hidden`, con il testo accanto.
- **Animazioni che durano:** l'anteprima della home parte da sola e gira più di 5 s. Senza pulsante di pausa (scelta di Luca) non si ferma mai: né col puntatore sopra (tolto l'11/12/2026, perché con il mouse sopra l'anteprima sembrava bloccata), né col focus o col movimento ridotto. WCAG 2.2.2 (livello A) chiederebbe un comando per fermarla. La scena del dettaglio è decorativa e si ferma col movimento ridotto, come la lancetta che trema, i pallini che respirano e il cartello che pulsa nelle misure.
- **Grafico:** ogni giorno è una colonna raggiungibile da tastiera, con nome e valori per gli screen reader; il riquadro compare al focus come al passaggio del mouse; tutti i valori stanno anche nelle card delle previsioni.

## Dove sta nel codice

- `src/index.css`:
  - in testa l'indice delle sezioni;
  - i token di base su `:root`: font, scala, spazi, raggi, durate;
  - le proprietà registrate (`@property`) dei colori del cielo;
  - su `.app` i token che dipendono dal cielo: le ombre e i tre livelli del rilievo (`--neu-*`) e i bordi (`--sky-line`, `--sky-line-strong`); dopo `.app` il blocco dei cieli chiari, che cambia la forza del rilievo;
  - un blocco `[data-sky="…"]` per cielo, con dentro la sua versione `[data-theme="dark"] &`;
  - le basi su `.app`, il focus e il pulsante in rilievo `.neu-button`, che usano i pulsanti e le ricerche recenti.
- I `.css` accanto ai componenti usano solo i token e sono annidati come il JSX.
- `src/components/ErrorMessage.css`: il fulmine e la sua animazione (`@keyframes bolt-strike`), accanto al componente.
- `src/data/skies.js`: la tabella da codice OpenWeather a cielo e icona.
- `src/utils/wind.js`: la conversione del vento da m/s a km/h e nodi.
- `src/hooks/use-theme.js` e `src/components/ThemeToggle.jsx`: la modalità notte.
- `src/data/app.js`: il nome e il claim dell'app, `APP_NAME` e `APP_CLAIM`.
- `src/components/WeatherHero.jsx` + `.css` e `src/hooks/use-favorites-weather.js`: l'anteprima delle città della home, col meteo di adesso; lo stesso meteo, caricato una volta in `Home`, va anche nelle card.
- `src/components/WeatherScene.jsx` + `.css`: gli elementi del meteo dietro al dettaglio.
- `src/components/ForecastChart.jsx` + `.css` e `src/utils/chart.js`: il grafico.
- `src/main.jsx` importa, in ordine, il CSS di Bootstrap, quello di Bootstrap Icons, il font e poi `index.css`.

## Grafico delle previsioni

Sotto le card dei prossimi giorni, nel dettaglio: «Andamento delle temperature», in un pannello in rilievo.

- **Forma:** due linee di 2 px su una scala comune, la massima nell'inchiostro del cielo e la minima nell'inchiostro secondario, coi punti da 8 px cerchiati di 2 px nel colore del cielo. Niente griglia e niente asse verticale: sotto, solo i giorni («sab», «dom»…).
- **Nomi delle linee:** alla fine di ciascuna, «Massima 13°» e «Minima 4°»; così non serve una legenda e la linea non si riconosce solo dal colore (i due inchiostri sono vicini).
- **Valori:** non su ogni punto, come prevedeva la prima versione di questo documento: dieci numeri coprirebbero le linee, e i valori ci sono già tutti nelle card sopra, che fanno da tabella. Al passaggio del mouse o al focus una linea verticale segue il giorno e un riquadro mostra giorno, massima e minima.
- **Fatto a mano in SVG**, senza librerie: le linee si stirano con la larghezza (`preserveAspectRatio="none"`, spessore fisso con `vector-effect`), punti e testi sono HTML posizionati in percentuale, così a 360 px restano nitidi.

## Scelte confermate (Luca, 11/12/2026)

- **I colori dei cieli** restano quelli della tabella.
- **Pioggia, temporale, neve e nebbia** hanno lo stesso colore di giorno e di notte; `night` vale solo per sereno e nuvoloso. In più, l'app ha la **modalità notte** con un pulsante.
- **Home, 404, caricamento ed errori** usano il cielo `base`; accanto a ogni errore compare un **fulmine**.
- **Le previsioni sul telefono** sono una lista a righe.
- **Il vento** si mostra in km/h e in nodi, non in m/s.
- **Stile neumorphism:** card, campi e pulsanti in rilievo, come materiale dell'app (vedi «Rilievo»).
- **Nome dell'app:** StazioneMeteo76, nell'header e nel titolo della pagina.
- **Home:** in cima il claim «La stazione meteo delle anomalie», poi un'anteprima delle città preferite col meteo di adesso, in dissolvenza, senza pulsante di pausa; card col meteo e l'ora locale, la più calda e la più fredda, le ricerche recenti.
- **Grafico delle previsioni:** fatto, non più extra.
- **Elementi del meteo** nel dettaglio: sole, luna, stelle, nuvole, pioggia, neve, nebbia e lampi.
- **Fondo crema** `#ECE4D0` per il cielo `base`, al posto del grigio azzurro, col rilievo gonfio e la luce al 40%.
- **Logo:** insegna anni '50 sullo sfondo, «Stazione Meteo» e l'ingranaggio col 76; niente mascotte.
- **Misure nel dettaglio:** qualità dell'aria, raggi UV e, per le 5 città preferite, radioattività con l'avviso su distanza e data del sensore; verde, ambra e rosso per il livello; lancetta che trema, pallini e cartello che pulsano.

## Scelte da controllare

Nate dalle conferme di sopra; le confermiamo o le cambiamo leggendo questo documento.

- **Modalità notte su tutti i cieli:** scurisce anche sereno, nuvoloso, neve e nebbia, non solo le pagine col cielo `base`. I colori notturni sono nella tabella «Modalità notte».
- **Prima visita secondo il sistema:** finché la persona non usa il pulsante, la modalità segue l'impostazione chiara o scura del dispositivo.
- **Il fulmine nel colore del testo**, non giallo: un giallo sul cielo `base` chiaro non arriva al contrasto di 3:1 richiesto per le icone.
- **Il fulmine sostituisce** l'icona di avviso di Bootstrap anche nell'`Alert` della ricerca, così ogni errore ha lo stesso segno.
- **Il rilievo anche sui cieli scuri e colorati:** il neumorphism classico nasce su fondi grigio chiaro. Qui ogni cielo ha le sue ombre ricavate dal suo colore; sui cieli scuri la luce è più debole (bianco al 12%), perché un alone chiaro su un blu notte sembrerebbe una sbavatura.
- **Il rilievo solo su ciò che si tocca o raccoglie dati:** card, pannelli, campo e pulsanti; header, testi e temperatura restano piatti.
- **Bordo di 1 px sul campo di ricerca:** è un'aggiunta al neumorphism puro, che non ha bordi, per arrivare al contrasto di 3:1 richiesto per i controlli.
- **Raggio delle card da 12 a 20 px**, perché il rilievo si legge meglio su angoli morbidi.
- **Il sole giallo** (`#FFD66B`), fuori dai cieli: un sole nell'inchiostro bianco sul blu sembrerebbe una luna.
- **I colori dei livelli** (verde, ambra, rosso) di qualità dell'aria, raggi UV e radioattività, chiesti da Luca: gli unici colori di stato dell'app, e mai da soli (c'è la parola).
- **Sul nuvoloso il sole resta,** più tenue e dietro le nuvole; sulla neve ci sono anche le nuvole.
- **Anteprima senza pausa, col Carousel di Bootstrap:** non si ferma mai, nemmeno col puntatore sopra; WCAG 2.2.2 (livello A) chiederebbe un comando per fermarla. Prima, fatta a mano, si fermava anche col focus e col movimento ridotto: si è scelto il Carousel per restare agli strumenti del corso (11/12/2026).
- **Grafico senza numeri su ogni punto,** coi nomi a fine linea e il riquadro al passaggio del mouse (vedi «Grafico delle previsioni»).
- **Pannelli col fondo pieno del cielo,** non più trasparenti, perché la scena non passi dietro ai dati.
