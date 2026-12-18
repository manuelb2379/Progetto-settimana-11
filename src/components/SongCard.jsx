import { useDispatch, useSelector } from 'react-redux';
import { FaHeart, FaRegHeart, FaPlay, FaPause } from 'react-icons/fa';
import { toggleLike, selectIsLiked } from '../redux/likedSlice';
import { playQueue, playPausa, selectBranoCorrente, selectInRiproduzione } from '../redux/playerSlice';
import { formatTime } from '../utils/formato';

/* lista e indice servono a far partire la coda dal brano cliccato */
const SongCard = ({ brano, lista = [brano], indice = 0 }) => {
  const dispatch = useDispatch();
  const piaciuto = useSelector((state) => selectIsLiked(state, brano.id));
  const branoCorrente = useSelector(selectBranoCorrente);
  const inRiproduzione = useSelector(selectInRiproduzione);

  const inCorso = branoCorrente?.id === brano.id;

  /* click sulla copertina: se è già questo brano fa play e pausa, altrimenti parte la coda da qui */
  const gestisciPlay = () => {
    if (inCorso) {
      dispatch(playPausa());
    } else {
      dispatch(playQueue({ brani: lista, indice }));
    }
  };

  return (
    <div className={`card-brano ${inCorso ? 'in-corso' : ''}`}>
      <button
        type="button"
        className="btn-copertina mb-2"
        onClick={gestisciPlay}
        aria-label={inCorso && inRiproduzione ? 'Pausa' : `Ascolta ${brano.title}`}
      >
        <img src={brano.album.cover_medium} alt={`Copertina di ${brano.album.title}`} className="copertina" />
        <span className="icona-play">{inCorso && inRiproduzione ? <FaPause /> : <FaPlay />}</span>
      </button>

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
