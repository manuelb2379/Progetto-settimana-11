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

App musicale in stile Spotify realizzata in React, con lo stato gestito da Redux. I brani arrivano dall'API di Deezer:
si cercano brani, si ordinano i risultati e si salvano i preferiti, che restano dopo il refresh.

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
- ✅ Ordinamento dei risultati per rilevanza, titolo o durata
- ✅ Pagina 404

### Versione avanzata

- ✅ Coda del player con Precedente/Successivo e passaggio automatico al brano dopo
- ❌ "Ascoltati di recente" con `extraReducers`
- ❌ Pagina Artista con RTK Query
- ❌ Almeno 3 test

### Extra

- ❌ Riproduzione casuale
- ❌ Pagina Album
- ❌ Tema chiaro/scuro con Context
- ❌ Conversione a TypeScript

### Scelte di sviluppo

- ✅ Solo componenti a funzione con gli hook, niente classi
- ✅ `BrowserRouter` e `Provider` in `main.jsx`, `Routes` e `Route` in `App.jsx`
- ✅ Un solo file CSS, il resto con React Bootstrap e le classi utility
- ✅ Una slice per ogni parte dello stato: home, ricerca, preferiti
- ✅ Fetch con `createAsyncThunk`, selettori scritti accanto alle slice
- ✅ Numero dei preferiti e durata totale calcolati dallo stato, non salvati
- ✅ La ricerca precedente viene annullata quando ne parte una nuova o si cambia pagina (`AbortController` e cleanup di `useEffect`)

### Aggiunte personali (non richieste dalla traccia)

- ✅ Home con tre sezioni: Rock Classics, Pop Culture e Hip Hop, con un solo thunk per tutte
- ✅ Caroselli orizzontali nella Home con le frecce ‹ ›, con tutti i brani restituiti dall'API
- ✅ Responsive: sotto i 936px la sidebar lascia il posto a una barra in alto con logo, menu e ricerca
- ✅ Bottone "GO" disattivato sotto i 3 caratteri
- ✅ Preferiti con numero dei brani e durata totale
- ✅ "Svuota" con richiesta di conferma, e il preferito più recente compare per primo
- ✅ Nome e logo inventati: Spotifake, con un cerchio turchese e barre da equalizzatore a forma di "V"
- ✅ Voci in alto (Trending, Podcast…) e bottoni Sign Up/Login solo grafici
- ✅ Card che si sollevano al passaggio del mouse
- ✅ Player in basso con play/pausa, barra di avanzamento cliccabile e volume con muto
- ✅ Click sulla copertina per ascoltare l'anteprima, il brano in corso ha il bordo turchese
- ✅ La coda è la sezione o la lista da cui parte il brano, e nei Preferiti c'è "Riproduci tutti"

## Struttura del progetto

```
src/
├── api/
│ └── deezer.js → indirizzo dell'API e funzione cercaBrani
├── assets/
│ └── logo.png → immagine del logo
├── components/
│ ├── BarraMobile.jsx → logo, menu col badge e ricerca sugli schermi stretti
│ ├── FormRicerca.jsx → input controllato, porta su /search?q=
│ ├── Layout.jsx → sidebar, barra mobile, voci in alto e Outlet
│ ├── Logo.jsx → immagine e scritta Spotifake
│ ├── PlayerBar.jsx → audio, comandi, avanzamento e volume del player
│ ├── Sidebar.jsx → logo, menu col badge, ricerca, Sign Up e Login
│ ├── SongCard.jsx → copertina cliccabile, brano, artista, album e cuore
│ ├── SongCarousel.jsx → titolo, frecce e riga dei brani che scorre in orizzontale
│ ├── SongGrid.jsx → titolo, spinner, errore e griglia delle card di ricerca e preferiti
│ └── TopNav.jsx → voci solo grafiche in alto
├── pages/
│ ├── Home.jsx → tre caroselli di brani
│ ├── NotFound.jsx → pagina 404
│ ├── Preferiti.jsx → riepilogo, riproduci tutti, svuota e griglia
│ └── SearchResults.jsx → ricerca e ordinamento
├── redux/
│ ├── homeSlice.js → createAsyncThunk delle sezioni della home
│ ├── likedSlice.js → preferiti e selettori
│ ├── localStorage.js → loadState e saveState
│ ├── playerSlice.js → coda, brano in corso, play e pausa, avanti e indietro
│ ├── searchSlice.js → createAsyncThunk searchSongs
│ └── store.js → configureStore, preloadedState e subscribe
├── utils/
│ └── formato.js → formatTime e durata totale
├── App.jsx → rotte annidate nel Layout
├── index.css → colori e regole personalizzate
└── main.jsx → Provider, BrowserRouter e import di Bootstrap e CSS
```

## Lo stato con Redux

| Slice    | Contenuto                                      | Salvata | Chi la modifica                 |
| -------- | ---------------------------------------------- | ------- | ------------------------------- |
| `home`   | brani, caricamento ed errore delle tre sezioni | no      | `caricaSezione`                 |
| `search` | risultati, caricamento ed errore della ricerca | no      | `searchSongs`                   |
| `liked`  | brani preferiti interi                         | sì      | `toggleLike`, `svuotaPreferiti` |
| `player` | coda, indice del brano in corso e play/pausa   | no      | `playQueue`, `playPausa`, `avanti`, `indietro` |

I preferiti sono salvati nel browser con la chiave `spotifake-stato`.

## Layout responsive

| Larghezza       | Cosa si vede                                                              |
| --------------- | ------------------------------------------------------------------------- |
| fino a 767px    | barra mobile in alto, voci in alto nascoste, card dei caroselli da 150px |
| da 768 a 935px  | barra mobile in alto e voci in alto, card dei caroselli da 200px          |
| da 936px in su  | sidebar fissa a sinistra, barra mobile nascosta                           |

## Rotte

| Indirizzo     | Pagina                             |
| ------------- | ---------------------------------- |
| `/`           | Home, dal logo e dalla voce "Home" |
| `/search?q=…` | risultati della ricerca            |
| `/preferiti`  | brani preferiti                    |
| `*`           | pagina 404                         |

## Librerie esterne

- [Redux Toolkit](https://redux-toolkit.js.org/) per store, slice e `createAsyncThunk`
- [React Redux](https://react-redux.js.org/) per `Provider`, `useSelector` e `useDispatch`
- [React Router](https://reactrouter.com/) per le rotte e la query `?q=`
- [React Bootstrap](https://react-bootstrap.github.io/) per griglia, bottoni, form, spinner e alert
- [Bootstrap 5.3](https://getbootstrap.com/) per le classi utility
- [React Icons](https://react-icons.github.io/react-icons/) con il set `fa` per casa, cuore, cestino, frecce e comandi del player

## API utilizzate

**[Deezer](https://developers.deezer.com/api)** tramite il proxy di Strive School, senza chiave

Indirizzo di base: `https://striveschool-api.herokuapp.com/api/deezer/`

| Richiesta              | Restituisce                                              |
| ---------------------- | -------------------------------------------------------- |
| `/search?q={testo}`    | fino a 25 brani con artista, album, durata e anteprima   |

L'API di Deezer non permette le richieste dirette dal browser (CORS), il proxy di Strive School invece sì:
per questo l'app chiama solo il proxy, senza `.env` e senza proxy di Vite. Attenzione all'indirizzo,
che va scritto con il trattino (`striveschool-api`): senza trattino il browser blocca la richiesta.

## Come avviarlo

1. Installare le dipendenze:

```bash
npm install
```

2. Avviare il server di sviluppo:

```bash
npm run dev
```

## Realizzato da

| Persona           | Ruolo                          |
| ----------------- | ------------------------------ |
| Manuel Burgalassi | README, React, Redux, JSX, CSS |