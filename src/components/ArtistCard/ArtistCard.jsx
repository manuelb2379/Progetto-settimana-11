import { Link } from 'react-router';
import './ArtistCard.css';

/* card rotonda di un artista nei risultati della ricerca, porta alla sua pagina */
const ArtistCard = ({ artista }) => {
  return (
    <Link to={`/artista/${artista.id}`} className="card-artista">
      <img src={artista.picture_medium} alt={artista.name} className="foto-card-artista mb-2" />
      <p className="mb-1 fw-bold text-truncate">{artista.name}</p>
      <p className="mb-0 small testo-tenue">Artista</p>
    </Link>
  );
};

export default ArtistCard;
