import { describe, it, expect } from 'vitest';
import recentReducer from './recentSlice';
import { branoAscoltato } from './playerSlice';

describe('recentSlice', () => {
  it('mette in cima l\'ultimo brano ascoltato senza doppioni', () => {
    let stato = recentReducer(undefined, branoAscoltato({ id: 1 }));
    stato = recentReducer(stato, branoAscoltato({ id: 2 }));
    stato = recentReducer(stato, branoAscoltato({ id: 1 }));

    expect(stato.brani.map((brano) => brano.id)).toEqual([1, 2]);
  });

  it('tiene al massimo 8 brani', () => {
    let stato = recentReducer(undefined, { type: 'avvio' });

    for (let id = 1; id <= 10; id++) {
      stato = recentReducer(stato, branoAscoltato({ id }));
    }

    expect(stato.brani).toHaveLength(8);
    expect(stato.brani[0].id).toBe(10);
  });
});
