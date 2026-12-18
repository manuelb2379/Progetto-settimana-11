export const URL_BASE = 'https://striveschool-api.herokuapp.com/api/deezer/';

/* cerca i brani su deezer, signal serve per poter annullare la richiesta */
export const cercaBrani = async (testo, signal) => {
  const risposta = await fetch(`${URL_BASE}search?q=${encodeURIComponent(testo)}`, { signal });

  if (!risposta.ok) {
    throw new Error(`Errore ${risposta.status}, riprova più tardi`);
  }

  const dati = await risposta.json();

  return dati.data ?? [];
};