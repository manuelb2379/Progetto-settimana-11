import { createContext, useContext, useEffect, useState } from 'react';

const CHIAVE = 'spotifake-tema';

const TemaContext = createContext(null);

/* tema salvato nel browser, scuro se non c'è niente */
const leggiTema = () => {
  try {
    return localStorage.getItem(CHIAVE) === 'chiaro' ? 'chiaro' : 'scuro';
  } catch {
    return 'scuro';
  }
};

/* dà a tutta l'app il tema e la funzione per cambiarlo */
export const TemaProvider = ({ children }) => {
  const [tema, setTema] = useState(leggiTema);

  // a ogni cambio salva il tema
  useEffect(() => {
    try {
      localStorage.setItem(CHIAVE, tema);
    } catch (errore) {
      console.error('tema non salvato', errore);
    }
  }, [tema]);

  const cambiaTema = () => {
    setTema((attuale) => (attuale === 'scuro' ? 'chiaro' : 'scuro'));
  };

  return <TemaContext.Provider value={{ tema, cambiaTema }}>{children}</TemaContext.Provider>;
};

/* scorciatoia per leggere il context dai componenti */
export const useTema = () => useContext(TemaContext);
