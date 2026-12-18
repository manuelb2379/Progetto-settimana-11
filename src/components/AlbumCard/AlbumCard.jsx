import { Link } from 'react-router';
import './AlbumCard.css';

/* card di un album nei risultati della ricerca, porta alla sua pagina */
const AlbumCard = ({ album, artista }) => {
  return (
    <Link to={`/album/${album.id}`} className="card-brano card-link">
      <img src={album.cover_medium} alt={`Copertina di ${album.title}`} className="copertina mb-2" />
      <p className="mb-1 fw-bold text-truncate">{album.title}</p>
      <p className="mb-0 testo-tenue text-truncate">{artista.name}</p>
    </Link>
  );
};

export default AlbumCard;
