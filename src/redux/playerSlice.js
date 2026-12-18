import { createSlice } from '@reduxjs/toolkit';

const playerSlice = createSlice({
  name: 'player',
  initialState: {
    coda: [],
    indice: 0,
    inRiproduzione: false,
  },
  reducers: {
    /* parte una nuova coda dal brano scelto */
    playQueue: (state, action) => {
      state.coda = action.payload.brani;
      state.indice = action.payload.indice;
      state.inRiproduzione = true;
    },
    playPausa: (state) => {
      if (state.coda.length === 0) return;
      state.inRiproduzione = !state.inRiproduzione;
    },
    /* brano dopo, a fine coda si ferma */
    avanti: (state) => {
      if (state.indice < state.coda.length - 1) {
        state.indice++;
        state.inRiproduzione = true;
      } else {
        state.inRiproduzione = false;
      }
    },
    indietro: (state) => {
      if (state.indice > 0) {
        state.indice--;
        state.inRiproduzione = true;
      }
    },
  },
});

export const { playQueue, playPausa, avanti, indietro } = playerSlice.actions;

export const selectBranoCorrente = (state) => state.player.coda[state.player.indice] ?? null;
export const selectInRiproduzione = (state) => state.player.inRiproduzione;
export const selectHaPrecedente = (state) => state.player.indice > 0;
export const selectHaSuccessivo = (state) => state.player.indice < state.player.coda.length - 1;

export default playerSlice.reducer;
