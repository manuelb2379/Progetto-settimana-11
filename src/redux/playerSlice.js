import { createSlice, createAction } from '@reduxjs/toolkit';

/* il player avvisa che è partito un brano, la ascolta recentSlice */
export const branoAscoltato = createAction('player/branoAscoltato');

/* indici dei brani che con la casuale non sono ancora stati suonati, senza quello in corso */
const daSuonare = (player) =>
  player.coda.map((_, i) => i).filter((i) => i !== player.indice && !player.suonati.includes(i));

const playerSlice = createSlice({
  name: 'player',
  initialState: {
    coda: [],
    indice: 0,
    inRiproduzione: false,
    ripeti: false,
    casuale: false,
    suonati: [], // indici già suonati con la casuale, nell'ordine in cui sono passati
  },
  reducers: {
    /* parte una nuova coda dal brano scelto e la casuale ricomincia da zero */
    playQueue: (state, action) => {
      state.coda = action.payload.brani;
      state.indice = action.payload.indice;
      state.inRiproduzione = true;
      state.suonati = [action.payload.indice];
    },
    playPausa: (state) => {
      if (state.coda.length === 0) return;
      state.inRiproduzione = !state.inRiproduzione;
    },
    /* brano dopo: con casuale uno a caso tra quelli non ancora suonati, altrimenti il successivo, a fine coda si ferma */
    avanti: {
      reducer: (state, action) => {
        if (state.casuale) {
          const rimasti = daSuonare(state);

          if (rimasti.length === 0) {
            state.inRiproduzione = false;
            state.suonati = [];
            return;
          }

          if (!state.suonati.includes(state.indice)) state.suonati.push(state.indice);
          state.indice = rimasti[Math.floor(action.payload * rimasti.length)];
          state.suonati.push(state.indice);
          state.inRiproduzione = true;
        } else if (state.indice < state.coda.length - 1) {
          state.indice++;
          state.inRiproduzione = true;
        } else {
          state.inRiproduzione = false;
        }
      },
      // il numero casuale si crea qui e non nel reducer, che deve restare puro
      prepare: () => ({ payload: Math.random() }),
    },
    /* brano prima: con casuale torna a quello suonato prima, altrimenti al precedente della coda */
    indietro: (state) => {
      if (state.casuale) {
        if (state.suonati.length < 2) return;
        state.suonati.pop();
        state.indice = state.suonati[state.suonati.length - 1];
        state.inRiproduzione = true;
      } else if (state.indice > 0) {
        state.indice--;
        state.inRiproduzione = true;
      }
    },
    toggleRipeti: (state) => {
      state.ripeti = !state.ripeti;
    },
    toggleCasuale: (state) => {
      state.casuale = !state.casuale;
      state.suonati = [state.indice];
    },
  },
});

export const { playQueue, playPausa, avanti, indietro, toggleRipeti, toggleCasuale } = playerSlice.actions;

export const selectBranoCorrente = (state) => state.player.coda[state.player.indice] ?? null;
export const selectInRiproduzione = (state) => state.player.inRiproduzione;
export const selectHaPrecedente = (state) =>
  state.player.casuale ? state.player.suonati.length > 1 : state.player.indice > 0;
export const selectHaSuccessivo = (state) =>
  state.player.casuale ? daSuonare(state.player).length > 0 : state.player.indice < state.player.coda.length - 1;
export const selectRipeti = (state) => state.player.ripeti;
export const selectCasuale = (state) => state.player.casuale;

export default playerSlice.reducer;
