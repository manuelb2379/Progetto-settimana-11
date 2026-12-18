export const URL_BASE = 'https://striveschool-api.herokuapp.com/api/deezer/';

/* cerca i brani su deezer */
export const cercaBrani = async (testo) => {
  const risposta = await fetch(`${URL_BASE}search?q=${encodeURIComponent(testo)}`);

  if (!risposta.ok) {
    throw new Error(`Errore ${risposta.status}, riprova più tardi`);
  }

  const dati = await risposta.json();

  return dati.data ?? [];
};