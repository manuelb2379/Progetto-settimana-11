import { configureStore } from '@reduxjs/toolkit';
import homeReducer from './homeSlice';
import searchReducer from './searchSlice';
import likedReducer from './likedSlice';
import playerReducer from './playerSlice';
import { loadState, saveState } from './localStorage';

export const store = configureStore({
  reducer: {
    home: homeReducer,
    search: searchReducer,
    liked: likedReducer,
    player: playerReducer,
  },
  preloadedState: loadState(),
});

// a ogni cambio dello store salva i preferiti
store.subscribe(() => {
  saveState(store.getState());
});