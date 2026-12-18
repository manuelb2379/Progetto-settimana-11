import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ButtonGroup, Button } from 'react-bootstrap';
import SongGrid from '../components/SongGrid';
import { searchSongs } from '../redux/searchSlice';

const ORDINI = [
  { valore: 'rilevanza', etichetta: 'Rilevanza' },
  { valore: 'titolo', etichetta: 'Titolo' },
  { valore: 'durata', etichetta: 'Durata' },
];

const FILTRI = [
  { valore: 'tutti', etichetta: 'Tutti' },
  { valore: 'brano', etichetta: 'Brano' },
  { valore: 'artista', etichetta: 'Artista' },
  { valore: 'album', etichetta: 'Album' },
];

/* per ogni filtro una funzione che dice se il brano va tenuto */
const CONTIENE = {
  tutti: () => true,
  brano: (brano, testo) => brano.title.toLowerCase().includes(testo),
  artista: (brano, testo) => brano.artist.name.toLowerCase().includes(testo),
  album: (brano, testo) => brano.album.title.toLowerCase().includes(testo),
};

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';

  const dispatch = useDispatch();
  const { risultati, caricamento, errore } = useSelector((state) => state.search);

  const [ordine, setOrdine] = useState('rilevanza');
  const [filtro, setFiltro] = useState('tutti');

  // nuova ricerca ogni volta che cambia q
  useEffect(() => {
    if (q.trim().length < 3) return;
    dispatch(searchSongs(q));
  }, [q, dispatch]);

  if (q.trim().length < 3) {
    return <p>Scrivi almeno 3 caratteri nella barra di ricerca.</p>;
  }

  // prima si filtra, poi si ordina
  const testo = q.trim().toLowerCase();
  let mostrati = risultati.filter((brano) => CONTIENE[filtro](brano, testo));

  if (ordine === 'titolo') {
    mostrati = mostrati.toSorted((a, b) => a.title.localeCompare(b.title));
  } else if (ordine === 'durata') {
    mostrati = mostrati.toSorted((a, b) => a.duration - b.duration);
  }

  const messaggioVuoto = filtro === 'tutti' ? `Nessun risultato per "${q}".` : `Nessun ${filtro} contiene "${q}".`;

  return (
    <>
      <h1 className="fw-bold mb-3">Risultati per "{q}"</h1>

      {/* filtri e ordinamento */}
      <div className="d-flex flex-wrap gap-3 mb-4">
        <ButtonGroup size="sm" aria-label="Filtra i risultati">
          {FILTRI.map(({ valore, etichetta }) => (
            <Button
              key={valore}
              variant={filtro === valore ? 'secondary' : 'outline-secondary'}
              onClick={() => setFiltro(valore)}
            >
              {etichetta}
            </Button>
          ))}
        </ButtonGroup>

        <ButtonGroup size="sm" aria-label="Ordina i risultati">
          {ORDINI.map(({ valore, etichetta }) => (
            <Button
              key={valore}
              variant={ordine === valore ? 'secondary' : 'outline-secondary'}
              onClick={() => setOrdine(valore)}
            >
              {etichetta}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      <SongGrid brani={mostrati} caricamento={caricamento} errore={errore} messaggioVuoto={messaggioVuoto} />
    </>
  );
};

export default SearchResults;