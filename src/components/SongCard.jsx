import { useDispatch, useSelector } from 'react-redux';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { toggleLike, selectIsLiked } from '../redux/likedSlice';
import { formatTime } from '../utils/formato';

const SongCard = ({ brano }) => {
  const dispatch = useDispatch();
  const piaciuto = useSelector((state) => selectIsLiked(state, brano.id));

  return (
    <div className="card-brano">
      <img src={brano.album.cover_medium} alt={`Copertina di ${brano.album.title}`} className="copertina mb-2" />

      <p className="mb-1">
        Brano: <span className="fw-bold">"{brano.title}"</span> · {formatTime(brano.duration)}
      </p>
      <p className="mb-1">
        Artista: <span className="fw-bold">{brano.artist.name}</span>
      </p>
      <p className="mb-1">
        Album: <span className="fw-bold">{brano.album.title}</span>
      </p>

      <button
        type="button"
        className={`btn-cuore ${piaciuto ? 'attivo' : ''}`}
        onClick={() => dispatch(toggleLike(brano))}
        aria-label={piaciuto ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
      >
        {piaciuto ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
};

export default SongCard;