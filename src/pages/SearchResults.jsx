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

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';

  const dispatch = useDispatch();
  const { risultati, caricamento, errore } = useSelector((state) => state.search);

  const [ordine, setOrdine] = useState('rilevanza');

  // nuova ricerca ogni volta che cambia q, quella vecchia viene annullata
  useEffect(() => {
    if (q.trim().length < 3) return;
    const richiesta = dispatch(searchSongs(q));

    return () => richiesta.abort();
  }, [q, dispatch]);

  if (q.trim().length < 3) {
    return <p>Scrivi almeno 3 caratteri nella barra di ricerca.</p>;
  }

  let mostrati = risultati;
  if (ordine === 'titolo') {
    mostrati = risultati.toSorted((a, b) => a.title.localeCompare(b.title));
  } else if (ordine === 'durata') {
    mostrati = risultati.toSorted((a, b) => a.duration - b.duration);
  }

  return (
    <>
      <h1 className="fw-bold mb-3">Risultati per "{q}"</h1>

      {/* ordinamento */}
      <ButtonGroup size="sm" className="mb-4" aria-label="Ordina i risultati">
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

      <SongGrid brani={mostrati} caricamento={caricamento} errore={errore} messaggioVuoto={`Nessun risultato per "${q}".`} />
    </>
  );
};

export default SearchResults;