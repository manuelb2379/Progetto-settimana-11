import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch } from 'react-redux';
import { Button, Spinner, Alert } from 'react-bootstrap';
import { FaPlay } from 'react-icons/fa';
import ListaBrani from '../../components/ListaBrani/ListaBrani';
import Carosello from '../../components/Carosello/Carosello';
import ArtistCard from '../../components/ArtistCard/ArtistCard';
import { useGetArtistaQuery, useGetTopArtistaQuery } from '../../redux/deezerApi';
import { playQueue } from '../../redux/playerSlice';
import { durataTotale } from '../../utils/formato';
import './Artista.css';

const Artista = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: artista, isLoading: caricaArtista, isError: erroreArtista } = useGetArtistaQuery(id);
  const { data: brani = [], isLoading: caricaBrani, isError: erroreBrani } = useGetTopArtistaQuery(id);

  // aprendo un altro artista dal carosello si torna in cima alla pagina
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (caricaArtista || caricaBrani) {
    return <Spinner animation="border" style={{ color: 'var(--accento)' }} />;
  }

  // il proxy risponde con un oggetto error quando l'artista non esiste
  if (erroreArtista || erroreBrani || !artista || artista.error) {
    return <Alert variant="danger">Artista non trovato, riprova più tardi.</Alert>;
  }

  // il proxy non ha i generi né gli artisti correlati: si usano quelli che hanno collaborato ai suoi brani, una volta sola ciascuno
  const simili = brani
    .flatMap((brano) => brano.contributors ?? [])
    .filter((altro, i, tutti) => altro.id !== artista.id && tutti.findIndex((primo) => primo.id === altro.id) === i);

  return (
    <div className="pagina-sfondo" style={{ '--sfondo-pagina': `url(${artista.picture_xl})` }}>
      {/* intestazione dell'artista */}
      <div className="d-flex flex-wrap align-items-center gap-4 mb-4">
        <img src={artista.picture_big} alt={artista.name} className="foto-artista" />

        <div>
          <p className="small text-uppercase fw-bold mb-1 testo-tenue">Artista</p>
          <h1 className="display-5 fw-bold mb-2">{artista.name}</h1>

          <div className="d-flex flex-wrap align-items-center gap-3">
            <span className="testo-tenue">
              {artista.nb_fan.toLocaleString('it-IT')} fan · {brani.length} {brani.length === 1 ? 'brano' : 'brani'} ·{' '}
              {durataTotale(brani)}
            </span>
            {brani.length > 0 && (
              <Button
                size="sm"
                className="badge-accento border-0 rounded-pill fw-bold"
                onClick={() => dispatch(playQueue({ brani, indice: 0 }))}
              >
                <FaPlay className="me-2" />
                Riproduci
              </Button>
            )}
          </div>
        </div>
      </div>

      <h2 className="fw-bold mb-3">Brani più popolari</h2>
      {brani.length > 0 ? (
        <ListaBrani brani={brani} dettaglio="album" />
      ) : (
        <p>Nessun brano da ascoltare per questo artista.</p>
      )}

      {/* artisti dello stesso genere */}
      {simili.length > 0 && (
        <div className="mt-5">
          <Carosello titolo="Artisti simili">
            {simili.map((altro) => (
              <div key={altro.id} className="cella-carosello">
                <ArtistCard artista={altro} />
              </div>
            ))}
          </Carosello>
        </div>
      )}
    </div>
  );
};

export default Artista;
