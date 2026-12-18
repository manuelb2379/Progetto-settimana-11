import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router';
import SongCard from './SongCard';
import likedReducer from '../../redux/likedSlice';
import playerReducer from '../../redux/playerSlice';

const brano = {
  id: 1,
  title: 'Bohemian Rhapsody',
  duration: 354,
  preview: '',
  artist: { id: 412, name: 'Queen' },
  album: { id: 9, title: 'A Night at the Opera', cover_medium: 'copertina.jpg' },
};

/* la card ha bisogno di uno store e di un router, come dentro l'app */
const mostraCard = () => {
  const store = configureStore({ reducer: { liked: likedReducer, player: playerReducer } });

  render(
    <Provider store={store}>
      <MemoryRouter>
        <SongCard brano={brano} />
      </MemoryRouter>
    </Provider>,
  );

  return store;
};

describe('SongCard', () => {
  it('mostra il titolo e il link alla pagina dell\'artista', () => {
    mostraCard();

    expect(screen.getByText('Bohemian Rhapsody')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Queen' })).toHaveAttribute('href', '/artista/412');
  });

  it('il cuore aggiunge e toglie il brano dai preferiti', async () => {
    const utente = userEvent.setup();
    const store = mostraCard();

    await utente.click(screen.getByRole('button', { name: 'Aggiungi ai preferiti' }));
    expect(store.getState().liked.brani).toHaveLength(1);

    await utente.click(screen.getByRole('button', { name: 'Togli dai preferiti' }));
    expect(store.getState().liked.brani).toHaveLength(0);
  });

  it('la copertina fa partire il brano nel player', async () => {
    const utente = userEvent.setup();
    const store = mostraCard();

    await utente.click(screen.getByRole('button', { name: 'Ascolta Bohemian Rhapsody' }));

    expect(store.getState().player.inRiproduzione).toBe(true);
    expect(store.getState().player.coda[0].id).toBe(1);
  });
});
