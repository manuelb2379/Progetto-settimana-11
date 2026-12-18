import { createSlice } from '@reduxjs/toolkit';
import { branoAscoltato } from './playerSlice';

const MAX_RECENTI = 8;

const recentSlice = createSlice({
  name: 'recent',
  initialState: {
    brani: [],
  },
  reducers: {},
  /* ogni brano che passa dal player va in cima, senza doppioni */
  extraReducers: (builder) => {
    builder.addCase(branoAscoltato, (state, action) => {
      const brano = action.payload;

      state.brani = state.brani.filter((recente) => recente.id !== brano.id);
      state.brani.unshift(brano);
      state.brani = state.brani.slice(0, MAX_RECENTI);
    });
  },
});

export const selectRecenti = (state) => state.recent.brani;

export default recentSlice.reducer;
