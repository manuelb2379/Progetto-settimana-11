import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { FaHeart, FaRegHeart, FaPlay, FaPause } from 'react-icons/fa';
import { toggleLike, selectIsLiked } from '../../redux/likedSlice';
import { playQueue, playPausa, selectBranoCorrente, selectInRiproduzione } from '../../redux/playerSlice';
import './SongCard.css';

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

      {/* titolo e artista su una riga sola, così tutte le card sono alte uguali */}
      <p className="mb-1 fw-bold text-truncate">{brano.title}</p>

      {/* artista a sinistra e cuore a destra */}
      <div className="d-flex align-items-center justify-content-between gap-2">
        <p className="mb-0 text-truncate">
          <Link to={`/artista/${brano.artist.id}`} className="link-brano">
            {brano.artist.name}
          </Link>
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
    </div>
  );
};

export default SongCard;
