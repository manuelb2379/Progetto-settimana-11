import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cercaBrani } from '../api/deezer';

const BRANI_PER_SEZIONE = 25;

/* cerca tutti gli artisti del genere insieme, tiene solo i loro brani e li ordina dal più popolare,
la chiave della sezione arriva al reducer dentro action.meta.arg */
export const caricaSezione = createAsyncThunk(
  'home/caricaSezione',
  async ({ artisti }) => {
    const risultati = await Promise.all(artisti.map((artista) => cercaBrani(artista)));

    // la ricerca restituisce anche brani di altri artisti, si tengono solo quelli giusti
    const brani = risultati.flatMap((lista, i) =>
      lista.filter((brano) => brano.artist.name.toLowerCase() === artisti[i].toLowerCase()),
    );

    // lo stesso brano può arrivare da due ricerche
    const unici = brani.filter((brano, i) => brani.findIndex((altro) => altro.id === brano.id) === i);

    return unici.toSorted((a, b) => b.rank - a.rank).slice(0, BRANI_PER_SEZIONE);
  },
  {
    // parte solo se la sezione non ha già i brani e non li sta già caricando, così l'api non riceve richieste inutili
    condition: ({ chiave }, { getState }) => {
      const sezione = getState().home.sezioni[chiave];
      return !sezione.caricamento && sezione.brani.length === 0;
    },
  },
);

const sezioneVuota = { brani: [], caricamento: false, errore: null };

const homeSlice = createSlice({
  name: 'home',
  initialState: {
    sezioni: {
      rock: { ...sezioneVuota },
      pop: { ...sezioneVuota },
      hiphop: { ...sezioneVuota },
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(caricaSezione.pending, (state, action) => {
        const sezione = state.sezioni[action.meta.arg.chiave];
        sezione.caricamento = true;
        sezione.errore = null;
      })
      .addCase(caricaSezione.fulfilled, (state, action) => {
        const sezione = state.sezioni[action.meta.arg.chiave];
        sezione.caricamento = false;
        sezione.brani = action.payload; // tutti i brani che arrivano dall'api
      })
      .addCase(caricaSezione.rejected, (state, action) => {
        const sezione = state.sezioni[action.meta.arg.chiave];
        sezione.caricamento = false;
        sezione.errore = action.error.message;
      });
  },
});

export default homeSlice.reducer;