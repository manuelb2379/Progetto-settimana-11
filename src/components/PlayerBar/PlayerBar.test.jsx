import { describe, it, expect, beforeAll } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import PlayerBar from './PlayerBar';
import playerReducer, { playQueue } from '../../redux/playerSlice';
import { deezerApi } from '../../redux/deezerApi';
import { TemaProvider } from '../../context/TemaContext';

const brano = {
  id: 1,
  title: 'Bohemian Rhapsody',
  duration: 354,
  preview: 'anteprima.mp3',
  artist: { id: 412, name: 'Queen' },
  album: { id: 9, title: 'A Night at the Opera', cover_small: 'piccola.jpg', cover_big: 'grande.jpg' },
};

// jsdom non sa suonare l'audio, quindi play e pause diventano funzioni vuote
beforeAll(() => {
  window.HTMLMediaElement.prototype.play = () => Promise.resolve();
  window.HTMLMediaElement.prototype.pause = () => {};
});

/* player con un brano già in coda, dentro store e tema come nell'app */
const mostraPlayer = () => {
  const store = configureStore({
    reducer: { player: playerReducer, [deezerApi.reducerPath]: deezerApi.reducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(deezerApi.middleware),
  });
  store.dispatch(playQueue({ brani: [brano], indice: 0 }));

  render(
    <Provider store={store}>
      <TemaProvider>
        <PlayerBar />
      </TemaProvider>
    </Provider>,
  );

  return store;
};

describe('PlayerBar', () => {
  it('apre il player a tutto schermo, i comandi funzionano e si chiude', async () => {
    const utente = userEvent.setup();
    const store = mostraPlayer();

    await utente.click(screen.getByRole('button', { name: 'Apri il player a tutto schermo' }));
    expect(screen.getByRole('heading', { name: 'Bohemian Rhapsody' })).toBeInTheDocument();

    // il secondo bottone pausa è quello del player grande
    await utente.click(screen.getAllByRole('button', { name: 'Pausa' })[1]);
    expect(store.getState().player.inRiproduzione).toBe(false);

    await utente.click(screen.getByRole('button', { name: 'Chiudi' }));
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'Bohemian Rhapsody' })).not.toBeInTheDocument());
  });

  it('il tasto indietro chiude il player a tutto schermo', async () => {
    const utente = userEvent.setup();
    mostraPlayer();

    await utente.click(screen.getByRole('button', { name: 'Apri il player a tutto schermo' }));
    expect(screen.getByRole('heading', { name: 'Bohemian Rhapsody' })).toBeInTheDocument();

    window.history.back(); // come il tasto indietro del telefono
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'Bohemian Rhapsody' })).not.toBeInTheDocument());
  });
});
