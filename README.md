# Spotifake

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white&labelColor=555)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white&labelColor=555)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-764ABC?logo=redux&logoColor=white&labelColor=555)
![React Redux](https://img.shields.io/badge/React%20Redux-764ABC?logo=redux&logoColor=white&labelColor=555)
![React Router](https://img.shields.io/badge/React%20Router-CA4245?logo=reactrouter&logoColor=white&labelColor=555)
![React Bootstrap](https://img.shields.io/badge/React%20Bootstrap-41E0FD?logo=reactbootstrap&logoColor=white&labelColor=555)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white&labelColor=555)
![React Icons](https://img.shields.io/badge/React%20Icons-E91E63?labelColor=555)
![Deezer](https://img.shields.io/badge/Deezer-API-A238FF?labelColor=555)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white&labelColor=555)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white&labelColor=555)

App musicale in stile Spotify realizzata in React, con lo stato gestito da Redux. I brani arrivano dall'API di Deezer:
si cercano brani, si ascoltano le anteprime con un player che gestisce la coda, si salvano i preferiti
e si aprono le pagine di artisti e album. Preferiti, ascoltati di recente e tema restano dopo il refresh.

**Sito online:** [progetto-settimana-11.vercel.app](https://progetto-settimana-11.vercel.app)

## Funzionalità

Legenda: ✅ fatto · ❌ non fatto

### Versione base

- ✅ Rotte con un `Layout` comune e `<Outlet />`
- ✅ Il form di ricerca porta su `/search?q=`
- ✅ `SearchResults` legge `q` con `useSearchParams` e avvia `searchSongs`
- ✅ `likedSlice` salva il brano intero e la pagina Preferiti lo mostra

### Versione intermedia

- ✅ Persistenza in `localStorage`: `loadState` in `preloadedState` e `saveState` in `store.subscribe`
- ✅ Badge con il numero di preferiti nella sidebar
- ✅ Ordinamento e filtro dei risultati: Tutti, Brani, Album e Artisti
- ✅ Pagina 404

### Versione avanzata

- ✅ Coda del player con Precedente/Successivo e passaggio automatico al brano dopo
- ✅ "Ascoltati di recente" con `extraReducers`
- ✅ Pagina Artista con RTK Query
- ✅ Almeno 3 test: 15 test in 6 file con Vitest e Testing Library

### Extra

- ✅ Riproduzione casuale
- ✅ Pagina Album
- ✅ Tema chiaro/scuro con Context
- ❌ Conversione a TypeScript

### Scelte di sviluppo

- ✅ Solo componenti a funzione con gli hook, niente classi
- ✅ `BrowserRouter` e `Provider` in `main.jsx`, `Routes` e `Route` in `App.jsx`
- ✅ Grafica con React Bootstrap e le classi utility, CSS personale solo dove serve
- ✅ Una slice per ogni parte dello stato: home, ricerca, preferiti, player e ascoltati di recente
- ✅ Fetch con `createAsyncThunk` per home e ricerca, RTK Query per le pagine Artista e Album, selettori scritti accanto alle slice
- ✅ Numero dei preferiti e durata totale calcolati dallo stato, non salvati
- ✅ La ricerca precedente viene annullata quando ne parte una nuova o si cambia pagina (`AbortController` e cleanup di `useEffect`)
- ✅ Le sezioni della Home si scaricano una volta sola (`condition` di `createAsyncThunk`), per non superare il limite di richieste del proxy (errore 429)
- ✅ Il numero casuale della riproduzione casuale si crea nel `prepare` dell'azione, così il reducer resta puro
- ✅ Il tema non sta in Redux ma in un Context, perché serve solo all'aspetto e non ai dati
- ✅ Ogni componente e pagina ha la sua cartella con il suo file CSS; in `index.css` restano solo colori, temi e classi usate da più componenti

### Aggiunte personali (non richieste dalla traccia)

- ✅ Home con tre generi: Rock Classics, Pop Culture e Hip Hop, ognuno con i 25 brani più popolari (`rank`) di tre artisti del genere, con un solo thunk per tutte
- ✅ Caroselli orizzontali nella Home con le frecce ‹ ›
- ✅ Responsive: sotto i 936px la sidebar lascia il posto a una barra in alto con logo, menu e ricerca, che scorre via con la pagina
- ✅ Player responsive: sul telefono copertina, comandi e volume verticale stanno in alto e il titolo sotto; il player a tutto schermo entra nello schermo senza barra di scorrimento
- ✅ Sul telefono ripeti e casuale si spengono subito al secondo tocco (gli effetti del passaggio del mouse valgono solo dove c'è un mouse)
- ✅ Bottone "GO" disattivato sotto i 3 caratteri
- ✅ Preferiti con numero dei brani e durata totale
- ✅ "Svuota" con richiesta di conferma, e il preferito più recente compare per primo
- ✅ Nome e logo inventati: Spotifake, con un cerchio turchese e barre da equalizzatore a forma di "V"
- ✅ Voci in alto (Trending, Podcast…) e bottoni Sign Up/Login solo grafici
- ✅ Card tutte uguali che si sollevano al passaggio del mouse, con titolo, artista e cuore dei preferiti in un cerchio verde chiaro
- ✅ Ricerca divisa in sezioni (prima i brani, poi gli album, in fondo gli artisti) con card rotonde per gli artisti
- ✅ Bottone "Carica altri" dopo 12 brani e dopo 6 album, che chiede altri brani all'API quando quelli scaricati finiscono
- ✅ Pagine Artista e Album con una lista dei brani: titolo, album o artista sotto, durata e cuore dei preferiti
- ✅ Nelle pagine Artista e Album la foto o la copertina fa anche da sfondo trasparente, intera, che sfuma verso il basso
- ✅ In fondo alla pagina Artista un carosello di artisti simili, in fondo alla pagina Album gli altri album dello stesso artista
- ✅ Player in basso sempre visibile, con play/pausa, barra di avanzamento con il pallino da trascinare (anche col dito e con le frecce della tastiera), durata del brano e volume con muto
- ✅ Logo di Spotifake come favicon
- ✅ Sito pubblicato su Vercel, che si aggiorna a ogni push
- ✅ Click sulla copertina per ascoltare l'anteprima, il brano in corso ha il bordo turchese
- ✅ La coda è la sezione o la lista da cui parte il brano, e nei Preferiti c'è "Riproduci tutti"
- ✅ Ripeti il brano in corso, oltre alla riproduzione casuale
- ✅ La casuale non ripete un brano finché non sono passati tutti: poi il player si ferma, e ⏮ torna al brano ascoltato prima
- ✅ Volume fluido e colorato di verde fino al livello scelto, con la percentuale sopra il cursore mentre lo si trascina, e sul telefono un volume verticale che si apre dal player
- ✅ Toccando copertina o titolo nel player si apre il player a tutto schermo, con copertina grande e gli stessi comandi; sul telefono si chiude con la freccia, con il tasto indietro o trascinando la copertina verso il basso
- ✅ Il nome dell'artista nelle card e nelle liste porta alla sua pagina, il titolo dell'album nella ricerca e nelle liste porta alla sua; nelle due pagine c'è un bottone "Riproduci"
- ✅ Nella pagina Artista ci sono foto, numero dei fan, brani più popolari e durata totale
- ✅ Bottone del tema sempre visibile in alto a destra, anche sul telefono
- ✅ "Ascoltati di recente" registra ogni brano che passa dal player: click, ⏭ ⏮, passaggio automatico e casuale
- ✅ Le anteprime scadute dei brani salvati (preferiti e recenti) vengono richieste di nuovo prima di suonarle
- ✅ Effetti al passaggio del mouse sulle voci in alto, sui comandi del player e su Cookie Policy e Privacy

## Struttura del progetto

```
src/
├── api/
│ └── deezer.js → indirizzo dell'API, cercaBrani e controllo delle anteprime scadute
├── assets/
│ └── logo.png → immagine del logo
├── context/
│ └── TemaContext.jsx → TemaProvider e useTema, tema salvato nel browser
├── components/ → ogni componente nella sua cartella, con il suo css se ne ha uno
│ ├── AlbumCard/ → AlbumCard.jsx e .css: card di un album nei risultati della ricerca
│ ├── ArtistCard/ → ArtistCard.jsx e .css: card rotonda di un artista nei risultati della ricerca
│ ├── BarraMobile/ → BarraMobile.jsx e .css: logo, menu col badge e ricerca sugli schermi stretti
│ ├── Carosello/ → Carosello.jsx e .css: titolo, frecce e riga che scorre in orizzontale
│ ├── FormRicerca/ → FormRicerca.jsx e .test.jsx: input controllato, porta su /search?q=, test del bottone attivo da 3 caratteri
│ ├── Layout/ → Layout.jsx e .css: sidebar, barra mobile, voci in alto, Outlet e player
│ ├── ListaBrani/ → ListaBrani.jsx e .css: lista dei brani delle pagine artista e album
│ ├── Logo/ → Logo.jsx: immagine e scritta Spotifake
│ ├── PlayerBar/ → PlayerBar.jsx, .css e .test.jsx: audio, comandi, avanzamento, durata, volume e player a tutto schermo
│ ├── Sidebar/ → Sidebar.jsx e .css: logo, menu col badge, ricerca, Sign Up e Login
│ ├── SongCard/ → SongCard.jsx, .css e .test.jsx: copertina cliccabile, brano, link all'artista e cuore, con i test di link, cuore e play
│ ├── SongCarousel/ → SongCarousel.jsx: carosello dei brani della home con spinner ed errore
│ ├── SongGrid/ → SongGrid.jsx: titolo, spinner, errore e griglia delle card di ricerca e preferiti
│ └── TopNav/ → TopNav.jsx e .css: voci solo grafiche in alto e bottone del tema
├── pages/ → stessa regola dei componenti
│ ├── Album/ → Album.jsx e .css: copertina, artista, durata, lista dei brani e altri album dell'artista
│ ├── Artista/ → Artista.jsx e .css: foto, fan, lista dei brani più popolari e artisti simili
│ ├── Home/ → Home.jsx: ascoltati di recente e tre caroselli con gli artisti di ogni genere
│ ├── NotFound/ → NotFound.jsx: pagina 404
│ ├── Preferiti/ → Preferiti.jsx: riepilogo, riproduci tutti, svuota e griglia
│ └── SearchResults/ → SearchResults.jsx: ricerca e filtro per Tutti, Brani, Album e Artisti
├── redux/
│ ├── deezerApi.js → RTK Query: artista, suoi brani più popolari e suoi album, singolo brano e album
│ ├── homeSlice.js → createAsyncThunk delle sezioni: più ricerche insieme, ordinate per rank
│ ├── likedSlice.js → preferiti e selettori
│ ├── localStorage.js → loadState e saveState di preferiti e recenti
│ ├── playerSlice.js → coda, brano in corso, play e pausa, avanti e indietro, ripeti e casuale
│ ├── playerSlice.test.js → fine della coda, casuale senza ripetizioni e indietro con la casuale
│ ├── recentSlice.js → ascoltati di recente con extraReducers su branoAscoltato
│ ├── recentSlice.test.js → nessun doppione e al massimo 8 brani
│ ├── searchSlice.js → createAsyncThunk searchSongs e caricaAltriBrani
│ └── store.js → configureStore, middleware di RTK Query, preloadedState e subscribe
├── utils/
│ ├── formato.js → formatTime e durata totale
│ └── formato.test.js → test di formatTime e durataTotale
├── App.jsx → rotte annidate nel Layout
├── index.css → stili generali: colori, temi e classi usate da più componenti
├── main.jsx → Provider, TemaProvider, BrowserRouter e import di Bootstrap e CSS
└── setupTests.js → aggiunge i controlli di jest-dom a tutti i test
```

## Lo stato con Redux

| Slice    | Contenuto                                      | Salvata | Chi la modifica                 |
| -------- | ---------------------------------------------- | ------- | ------------------------------- |
| `home`   | brani, caricamento ed errore delle tre sezioni | no      | `caricaSezione`                 |
| `search` | risultati, caricamento, errore e fine dei risultati della ricerca | no | `searchSongs`, `caricaAltriBrani` |
| `liked`  | brani preferiti interi                         | sì      | `toggleLike`, `svuotaPreferiti` |
| `player` | coda, brano in corso, play/pausa, ripeti, casuale e brani già suonati | no  | `playQueue`, `playPausa`, `avanti`, `indietro`, `toggleRipeti`, `toggleCasuale` |
| `recent` | ultimi 8 brani passati dal player, senza doppioni | sì    | `branoAscoltato` (con `extraReducers`) |
| `deezerApi` | cache di RTK Query per artisti, album e singoli brani | no      | `getArtista`, `getTopArtista`, `getAlbumArtista`, `getBrano`, `getAlbum` |

## Dati salvati nel browser

| Chiave            | Contenuto                                  | Chi la scrive     |
| ----------------- | ------------------------------------------ | ----------------- |
| `spotifake-stato` | preferiti e ascoltati di recente           | `saveState`       |
| `spotifake-tema`  | `scuro` o `chiaro`                         | `TemaProvider`    |

## Layout responsive

| Larghezza       | Cosa si vede                                                              |
| --------------- | ------------------------------------------------------------------------- |
| fino a 767px    | barra mobile in alto che scorre con la pagina, voci in alto nascoste, card dei caroselli da 150px, volume verticale nel player |
| da 768 a 935px  | barra mobile in alto che scorre con la pagina e voci in alto, card dei caroselli da 200px, volume verticale nel player |
| da 936px in su  | sidebar fissa a sinistra, barra mobile nascosta, volume orizzontale a destra del player |

> **Nota sulla modalità mobile:** è pensata per essere provata su un telefono vero. Funziona anche restringendo
> la finestra del browser o con la vista dispositivi dei DevTools, ma alcune cose (il tocco sui bottoni, il
> trascinamento col dito, il tasto indietro, l'altezza dello schermo con la barra del browser) si comportano
> davvero solo sul telefono. Se qualcosa non torna, conviene controllare sul telefono aprendo il
> [sito pubblicato](https://progetto-settimana-11.vercel.app).

## Rotte

| Indirizzo     | Pagina                             |
| ------------- | ---------------------------------- |
| `/`           | Home, dal logo e dalla voce "Home" |
| `/search?q=…` | risultati della ricerca            |
| `/preferiti`  | brani preferiti                    |
| `/artista/:id` | pagina dell'artista, dal suo nome nelle card e dalla ricerca |
| `/album/:id`  | pagina dell'album, dalla ricerca, dalle liste e dagli altri album dell'artista |
| `*`           | pagina 404                         |

## Librerie esterne

- [Redux Toolkit](https://redux-toolkit.js.org/) per store, slice, `createAsyncThunk` e RTK Query
- [React Redux](https://react-redux.js.org/) per `Provider`, `useSelector` e `useDispatch`
- [React Router](https://reactrouter.com/) per le rotte, il parametro `:id` e la query `?q=`
- [React Bootstrap](https://react-bootstrap.github.io/) per griglia, bottoni, form, spinner e alert
- [Bootstrap 5.3](https://getbootstrap.com/) per le classi utility
- [React Icons](https://react-icons.github.io/react-icons/) con il set `fa` per casa, cuore, cestino, frecce, comandi del player, sole e luna

## API utilizzate

**[Deezer](https://developers.deezer.com/api)** tramite il proxy di Strive School, senza chiave

Indirizzo di base: `https://striveschool-api.herokuapp.com/api/deezer/`

| Richiesta              | Restituisce                                              |
| ---------------------- | -------------------------------------------------------- |
| `/search?q={testo}&index={n}` | 25 brani alla volta con artista, album, durata e anteprima, `index` per i successivi |
| `/album/{id}`          | dati dell'album con l'elenco completo dei brani          |
| `/track/{id}`          | un brano con un link nuovo all'anteprima                 |
| `/artist/{id}`         | nome, foto e numero di fan dell'artista                  |
| `/artist/{id}/top?limit=50` | i 50 brani più popolari dell'artista                |
| `/artist/{id}/albums?limit=50` | gli album dell'artista                           |

L'API di Deezer non permette le richieste dirette dal browser (CORS), il proxy di Strive School invece sì:
per questo l'app chiama solo il proxy, senza `.env` e senza proxy di Vite. Attenzione all'indirizzo,
che va scritto con il trattino (`striveschool-api`): senza trattino il browser blocca la richiesta.

## Limiti noti

- Deezer dà solo le anteprime dei brani, lunghe 30 secondi, e il loro link scade dopo 15 minuti
- Album e artisti della ricerca si ricavano dai brani trovati, perché il proxy non ha la ricerca per album o artista
- Il proxy non ha i generi né gli artisti correlati: gli "Artisti simili" sono quelli che hanno collaborato ai brani più popolari dell'artista
- TypeScript non è stato fatto

## Come avviarlo

1. Installare le dipendenze:

```bash
npm install
```

2. Avviare il server di sviluppo:

```bash
npm run dev
```

3. Avviare i test (Vitest resta in ascolto e li ripete a ogni salvataggio):

```bash
npm test
```

## Test

| File | Cosa controlla |
| --- | --- |
| `utils/formato.test.js` | minuti e secondi, durata totale in minuti e ore |
| `redux/playerSlice.test.js` | a fine coda il player si ferma, la casuale non ripete i brani, indietro torna al brano ascoltato prima |
| `redux/recentSlice.test.js` | ascoltati di recente senza doppioni e al massimo 8 |
| `components/SongCard/SongCard.test.jsx` | titolo e link all'artista, il cuore aggiunge e toglie dai preferiti, la copertina fa partire il player |
| `components/FormRicerca/FormRicerca.test.jsx` | il bottone GO si attiva solo con almeno 3 caratteri |
| `components/PlayerBar/PlayerBar.test.jsx` | il player a tutto schermo si apre, la pausa funziona e si chiude, anche con il tasto indietro |

## Pubblicazione

Il sito è online su **[https://progetto-settimana-11.vercel.app](https://progetto-settimana-11.vercel.app)**:
è l'indirizzo da aprire sul telefono per provare la modalità mobile.

È pubblicato su [Vercel](https://vercel.com/), collegato al repository GitHub: ogni push su `main` lo aggiorna.
Il file `vercel.json` rimanda tutti gli indirizzi a `index.html`, così anche ricaricando `/preferiti` o `/artista/13`
la pagina si apre invece di dare 404.

## Realizzato da

| Persona           | Ruolo                          |
| ----------------- | ------------------------------ |
| Manuel Burgalassi | README, React, Redux, JSX, CSS |