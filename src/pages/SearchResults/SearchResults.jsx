import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ButtonGroup, Button, Row, Col, Spinner, Alert } from 'react-bootstrap';
import SongGrid from '../../components/SongGrid/SongGrid';
import AlbumCard from '../../components/AlbumCard/AlbumCard';
import ArtistCard from '../../components/ArtistCard/ArtistCard';
import { searchSongs, caricaAltriBrani } from '../../redux/searchSlice';

const FILTRI = [
  { valore: 'tutti', etichetta: 'Tutti' },
  { valore: 'brani', etichetta: 'Brani' },
  { valore: 'album', etichetta: 'Album' },
  { valore: 'artisti', etichetta: 'Artisti' },
];

const PASSO_BRANI = 12;
const PASSO_ALBUM = 6;

/* bottone centrato sotto una sezione */
const BottoneAltri = ({ onClick, caricando }) => {
  return (
    <div className="text-center mt-3">
      <Button variant="outline-secondary" className="rounded-pill px-4" onClick={onClick} disabled={caricando}>
        {caricando ? <Spinner animation="border" size="sm" /> : 'Carica altri'}
      </Button>
    </div>
  );
};

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';

  const dispatch = useDispatch();
  const { risultati, caricamento, caricamentoAltri, finiti, errore } = useSelector((state) => state.search);

  const [filtro, setFiltro] = useState('tutti');
  const [quantiBrani, setQuantiBrani] = useState(PASSO_BRANI);
  const [quantiAlbum, setQuantiAlbum] = useState(PASSO_ALBUM);

  // nuova ricerca ogni volta che cambia q, quella vecchia viene annullata
  useEffect(() => {
    if (q.trim().length < 3) return;
    const richiesta = dispatch(searchSongs(q));

    // ogni nuova ricerca riparte dai primi brani e album
    setQuantiBrani(PASSO_BRANI);
    setQuantiAlbum(PASSO_ALBUM);

    return () => richiesta.abort();
  }, [q, dispatch]);

  if (q.trim().length < 3) {
    return <p>Scrivi almeno 3 caratteri nella barra di ricerca.</p>;
  }

  // album e artisti si ricavano dai brani trovati, prendendo ognuno una volta sola
  const conAlbumDiversi = risultati.filter(
    (brano, i) => risultati.findIndex((altro) => altro.album.id === brano.album.id) === i,
  );
  const conArtistiDiversi = risultati.filter(
    (brano, i) => risultati.findIndex((altro) => altro.artist.id === brano.artist.id) === i,
  );

  // con "Tutti" si vedono tutte le sezioni, altrimenti solo quella scelta
  const mostra = (sezione) => filtro === 'tutti' || filtro === sezione;

  const braniVisibili = risultati.slice(0, quantiBrani);
  const albumVisibili = conAlbumDiversi.slice(0, quantiAlbum);

  /* mostra altri brani, e se quelli scaricati non bastano ne chiede altri all'api */
  const altriBrani = () => {
    if (quantiBrani + PASSO_BRANI > risultati.length && !finiti) dispatch(caricaAltriBrani(q));
    setQuantiBrani((quanti) => quanti + PASSO_BRANI);
  };

  /* stessa cosa per gli album, che arrivano dai brani */
  const altriAlbum = () => {
    if (quantiAlbum + PASSO_ALBUM > conAlbumDiversi.length && !finiti) dispatch(caricaAltriBrani(q));
    setQuantiAlbum((quanti) => quanti + PASSO_ALBUM);
  };

  return (
    <>
      <h1 className="fw-bold mb-3">Risultati per "{q}"</h1>

      {/* filtro per tipo */}
      <ButtonGroup size="sm" className="mb-4" aria-label="Filtra i risultati">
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

      {caricamento && <Spinner animation="border" style={{ color: 'var(--accento)' }} className="d-block" />}

      {errore && <Alert variant="danger">{errore}</Alert>}

      {!caricamento && !errore && risultati.length === 0 && <p>Nessun risultato per "{q}".</p>}

      {!caricamento && !errore && risultati.length > 0 && (
        <>
          {mostra('brani') && (
            <SongGrid titolo="Brani" brani={braniVisibili}>
              {(quantiBrani < risultati.length || !finiti) && (
                <BottoneAltri onClick={altriBrani} caricando={caricamentoAltri} />
              )}
            </SongGrid>
          )}

          {mostra('album') && (
            <section className="mb-5">
              <h2 className="fw-bold mb-3">Album</h2>
              <Row xs={2} md={4} xl={5} xxl={6} className="g-3">
                {albumVisibili.map((brano) => (
                  <Col key={brano.album.id}>
                    <AlbumCard album={brano.album} artista={brano.artist} />
                  </Col>
                ))}
              </Row>
              {(quantiAlbum < conAlbumDiversi.length || !finiti) && (
                <BottoneAltri onClick={altriAlbum} caricando={caricamentoAltri} />
              )}
            </section>
          )}

          {mostra('artisti') && (
            <section className="mb-5">
              <h2 className="fw-bold mb-3">Artisti</h2>
              <Row xs={2} md={4} xl={5} xxl={6} className="g-3">
                {conArtistiDiversi.map((brano) => (
                  <Col key={brano.artist.id}>
                    <ArtistCard artista={brano.artist} />
                  </Col>
                ))}
              </Row>
            </section>
          )}
        </>
      )}
    </>
  );
};

export default SearchResults;
