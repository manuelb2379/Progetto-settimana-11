import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cercaBrani } from '../api/deezer';

/* chiede i brani di una sezione, la chiave arriva al reducer dentro action.meta.arg */
export const caricaSezione = createAsyncThunk('home/caricaSezione', async ({ query }) => {
  return cercaBrani(query);
});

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