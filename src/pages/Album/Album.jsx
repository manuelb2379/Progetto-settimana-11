import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { useDispatch } from 'react-redux';
import { Button, Spinner, Alert } from 'react-bootstrap';
import { FaPlay } from 'react-icons/fa';
import ListaBrani from '../../components/ListaBrani/ListaBrani';
import Carosello from '../../components/Carosello/Carosello';
import AlbumCard from '../../components/AlbumCard/AlbumCard';
import { useGetAlbumQuery, useGetAlbumArtistaQuery } from '../../redux/deezerApi';
import { playQueue } from '../../redux/playerSlice';
import { durataTotale } from '../../utils/formato';
import './Album.css';

const Album = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: album, isLoading, isError } = useGetAlbumQuery(id);
  // gli altri album partono solo quando si conosce l'artista
  const { data: albumArtista = [] } = useGetAlbumArtistaQuery(album?.artist?.id, { skip: !album?.artist });

  // aprendo un altro album dal carosello si torna in cima alla pagina
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (isLoading) {
    return <Spinner animation="border" style={{ color: 'var(--accento)' }} />;
  }

  // il proxy risponde con un oggetto error quando l'album non esiste
  if (isError || !album || album.error) {
    return <Alert variant="danger">Album non trovato, riprova più tardi.</Alert>;
  }

  const brani = album.tracks?.data ?? [];
  const altriAlbum = albumArtista.filter((altro) => altro.id !== album.id);

  return (
    <div className="pagina-sfondo" style={{ '--sfondo-pagina': `url(${album.cover_big})` }}>
      {/* intestazione dell'album */}
      <div className="d-flex flex-wrap align-items-center gap-4 mb-4">
        <img src={album.cover_big} alt={`Copertina di ${album.title}`} className="copertina-album" />

        <div>
          <p className="small text-uppercase fw-bold mb-1 testo-tenue">Album · {album.release_date?.slice(0, 4)}</p>
          <h1 className="display-6 fw-bold mb-2">{album.title}</h1>
          <p className="mb-2">
            <Link to={`/artista/${album.artist.id}`} className="link-brano">
              {album.artist.name}
            </Link>
            <span className="testo-tenue">
              {' '}
              · {brani.length} {brani.length === 1 ? 'brano' : 'brani'} · {durataTotale(brani)}
            </span>
          </p>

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

      <h2 className="fw-bold mb-3">Brani</h2>
      {brani.length > 0 ? (
        <ListaBrani brani={brani} dettaglio="artista" />
      ) : (
        <p>Questo album non ha brani da ascoltare.</p>
      )}

      {/* altri album dello stesso artista */}
      {altriAlbum.length > 0 && (
        <div className="mt-5">
          <Carosello titolo={`Altri album di ${album.artist.name}`}>
            {altriAlbum.map((altro) => (
              <div key={altro.id} className="cella-carosello">
                <AlbumCard album={altro} artista={album.artist} />
              </div>
            ))}
          </Carosello>
        </div>
      )}
    </div>
  );
};

export default Album;
