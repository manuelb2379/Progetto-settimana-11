export const URL_BASE = 'https://striveschool-api.herokuapp.com/api/deezer/';

/* i link delle anteprime durano 15 minuti, la scadenza è il numero dopo exp= */
export const anteprimaScaduta = (url) => {
  const trovato = url?.match(/exp=(\d+)/);
  if (!trovato) return false;

  const scadenza = Number(trovato[1]);
  const ora = Date.now() / 1000;

  return scadenza - 60 < ora; // un minuto di margine, così non scade mentre suona
};

/* cerca i brani su deezer, signal serve per poter annullare la richiesta e indice per avere i brani dopo i primi 25 */
export const cercaBrani = async (testo, signal, indice = 0) => {
  const pagina = indice > 0 ? `&index=${indice}` : '';
  const risposta = await fetch(`${URL_BASE}search?q=${encodeURIComponent(testo)}${pagina}`, { signal });

  if (!risposta.ok) {
    throw new Error(`Errore ${risposta.status}, riprova più tardi`);
  }

  const dati = await risposta.json();

  return dati.data ?? [];
};