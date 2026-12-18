/* trasforma i secondi in minuti e secondi, per esempio 334 diventa 5:34 */
export const formatTime = (secondi) => {
  if (!secondi) return '0:00';

  const minuti = Math.floor(secondi / 60);
  const resto = Math.floor(secondi % 60);

  return `${minuti}:${String(resto).padStart(2, '0')}`;
};

/* somma la durata di una lista di brani e la scrive in ore e minuti */
export const durataTotale = (brani) => {
  const totale = brani.reduce((somma, brano) => somma + brano.duration, 0);
  const ore = Math.floor(totale / 3600);
  const minuti = Math.floor((totale % 3600) / 60);

  return ore > 0 ? `${ore} h ${minuti} min` : `${minuti} min`;
};