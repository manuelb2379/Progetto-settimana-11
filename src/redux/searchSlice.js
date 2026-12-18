import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cercaBrani } from '../api/deezer';

const BRANI_PER_PAGINA = 25; // il proxy ne restituisce al massimo 25 per richiesta

/* ricerca dalla pagina dei risultati, il signal arriva da createAsyncThunk */
export const searchSongs = createAsyncThunk('search/searchSongs', async (q, { signal }) => {
  return cercaBrani(q, signal);
});

/* "carica altri": chiede i brani dopo quelli che ci sono già, con index */
export const caricaAltriBrani = createAsyncThunk('search/caricaAltriBrani', async (q, { getState, signal }) => {
  return cercaBrani(q, signal, getState().search.risultati.length);
});

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    risultati: [],
    caricamento: false,
    caricamentoAltri: false,
    finiti: false, // true quando l'api non ha più brani da dare
    errore: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state, action) => {
        state.query = action.meta.arg;
        state.caricamento = true;
        state.caricamentoAltri = false;
        state.errore = null;
        state.risultati = [];
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        state.caricamento = false;
        state.risultati = action.payload;
        state.finiti = action.payload.length < BRANI_PER_PAGINA;
      })
      .addCase(searchSongs.rejected, (state, action) => {
        if (action.meta.aborted) return; // ricerca annullata, ne è già partita un'altra
        state.caricamento = false;
        state.errore = action.error.message;
      })
      .addCase(caricaAltriBrani.pending, (state) => {
        state.caricamentoAltri = true;
      })
      .addCase(caricaAltriBrani.fulfilled, (state, action) => {
        if (action.meta.arg !== state.query) return; // nel frattempo è partita un'altra ricerca
        state.caricamentoAltri = false;

        // si aggiungono in fondo solo i brani che non c'erano già
        const nuovi = action.payload.filter((brano) => !state.risultati.some((vecchio) => vecchio.id === brano.id));
        state.risultati.push(...nuovi);
        state.finiti = action.payload.length < BRANI_PER_PAGINA || nuovi.length === 0;
      })
      .addCase(caricaAltriBrani.rejected, (state, action) => {
        if (action.meta.arg !== state.query) return;
        state.caricamentoAltri = false;
        state.finiti = true; // se la richiesta fallisce il bottone sparisce invece di riprovare all'infinito
      });
  },
});

export default searchSlice.reducer;
