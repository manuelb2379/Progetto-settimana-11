import { describe, it, expect } from 'vitest';
import { formatTime, durataTotale } from './formato';

describe('formatTime', () => {
  it('trasforma i secondi in minuti e secondi', () => {
    expect(formatTime(334)).toBe('5:34');
    expect(formatTime(65)).toBe('1:05');
  });

  it('senza secondi scrive 0:00', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(undefined)).toBe('0:00');
  });
});

describe('durataTotale', () => {
  it('somma le durate e le scrive in minuti', () => {
    const brani = [{ duration: 120 }, { duration: 180 }];
    expect(durataTotale(brani)).toBe('5 min');
  });

  it('sopra l\'ora aggiunge le ore', () => {
    const brani = [{ duration: 3000 }, { duration: 720 }];
    expect(durataTotale(brani)).toBe('1 h 2 min');
  });
});
