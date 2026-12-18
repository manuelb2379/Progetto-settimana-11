import { describe, it, expect } from 'vitest';
import playerReducer, { playQueue, avanti, indietro, toggleCasuale } from './playerSlice';

const brani = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];

/* parte dallo stato iniziale e fa partire la coda dal primo brano */
const statoConCoda = () => playerReducer(undefined, playQueue({ brani, indice: 0 }));

describe('playerSlice', () => {
  it('avanti passa al brano dopo e a fine coda si ferma', () => {
    let stato = statoConCoda();

    for (let i = 0; i < brani.length - 1; i++) {
      stato = playerReducer(stato, avanti());
    }
    expect(stato.indice).toBe(4);
    expect(stato.inRiproduzione).toBe(true);

    stato = playerReducer(stato, avanti());
    expect(stato.indice).toBe(4);
    expect(stato.inRiproduzione).toBe(false);
  });

  it('con la casuale suona tutti i brani una volta sola e poi si ferma', () => {
    let stato = playerReducer(statoConCoda(), toggleCasuale());
    const suonati = [stato.indice];

    for (let i = 0; i < brani.length - 1; i++) {
      stato = playerReducer(stato, avanti());
      suonati.push(stato.indice);
    }

    // cinque brani diversi, nessuno ripetuto
    expect(new Set(suonati).size).toBe(brani.length);

    stato = playerReducer(stato, avanti());
    expect(stato.inRiproduzione).toBe(false);
    expect(stato.suonati).toEqual([]);
  });

  it('con la casuale indietro torna al brano ascoltato prima', () => {
    let stato = playerReducer(statoConCoda(), toggleCasuale());
    stato = playerReducer(stato, avanti());
    const secondo = stato.indice;
    stato = playerReducer(stato, avanti());

    stato = playerReducer(stato, indietro());
    expect(stato.indice).toBe(secondo);
  });
});
