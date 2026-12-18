const CHIAVE = 'spotifake-stato';

/* legge preferiti e recenti salvati, undefined se non c'è niente o se il dato è rovinato */
export const loadState = () => {
  try {
    const salvato = localStorage.getItem(CHIAVE);
    if (salvato === null) return undefined;
    return JSON.parse(salvato);
  } catch (errore) {
    console.error('stato salvato non leggibile', errore);
    return undefined;
  }
};

/* salva solo la parte dello store che deve restare dopo il refresh */
export const saveState = (state) => {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify({ liked: state.liked, recent: state.recent }));
  } catch (errore) {
    console.error('stato non salvato', errore);
  }
};