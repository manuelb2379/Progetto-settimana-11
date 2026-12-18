import { configureStore } from '@reduxjs/toolkit';
import homeReducer from './homeSlice';
import searchReducer from './searchSlice';
import likedReducer from './likedSlice';
import playerReducer from './playerSlice';
import recentReducer from './recentSlice';
import { deezerApi } from './deezerApi';
import { loadState, saveState } from './localStorage';

export const store = configureStore({
  reducer: {
    home: homeReducer,
    search: searchReducer,
    liked: likedReducer,
    player: playerReducer,
    recent: recentReducer,
    [deezerApi.reducerPath]: deezerApi.reducer,
  },
  // il middleware di rtk query fa partire le richieste e gestisce la cache
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(deezerApi.middleware),
  preloadedState: loadState(),
});

// a ogni cambio dello store salva preferiti e ascoltati di recente
store.subscribe(() => {
  saveState(store.getState());
});