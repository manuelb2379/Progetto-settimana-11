import { createSlice } from '@reduxjs/toolkit';

const likedSlice = createSlice({
  name: 'liked',
  initialState: {
    brani: [],
  },
  reducers: {
    /* aggiunge il brano intero in cima, se c'era già lo toglie */
    toggleLike: (state, action) => {
      const indice = state.brani.findIndex((brano) => brano.id === action.payload.id);

      if (indice === -1) {
        state.brani.unshift(action.payload);
      } else {
        state.brani.splice(indice, 1);
      }
    },
    svuotaPreferiti: (state) => {
      state.brani = [];
    },
  },
});

export const { toggleLike, svuotaPreferiti } = likedSlice.actions;

export const selectPreferiti = (state) => state.liked.brani;
export const selectNumeroPreferiti = (state) => state.liked.brani.length;
export const selectIsLiked = (state, id) => state.liked.brani.some((brano) => brano.id === id);

export default likedSlice.reducer;