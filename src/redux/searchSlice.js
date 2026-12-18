import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cercaBrani } from '../api/deezer';

/* ricerca dalla pagina dei risultati */
export const searchSongs = createAsyncThunk('search/searchSongs', async (q) => {
  return cercaBrani(q);
});

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    risultati: [],
    caricamento: false,
    errore: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state) => {
        state.caricamento = true;
        state.errore = null;
        state.risultati = [];
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        state.caricamento = false;
        state.risultati = action.payload;
      })
      .addCase(searchSongs.rejected, (state, action) => {
        state.caricamento = false;
        state.errore = action.error.message;
      });
  },
});

export default searchSlice.reducer;