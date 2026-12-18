import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { FaHeart, FaRegHeart, FaPlay, FaPause } from 'react-icons/fa';
import { toggleLike, selectIsLiked } from '../../redux/likedSlice';
import { playQueue, playPausa, selectBranoCorrente, selectInRiproduzione } from '../../redux/playerSlice';
import { formatTime } from '../../utils/formato';
import './ListaBrani.css';

/* una riga: copertina e titolo fanno partire il brano, sotto l'album o l'artista, a destra durata e cuore */
const RigaBrano = ({ brano, lista, indice, dettaglio }) => {
  const dispatch = useDispatch();
  const piaciuto = useSelector((state) => selectIsLiked(state, brano.id));
  const branoCorrente = useSelector(selectBranoCorrente);
  const inRiproduzione = useSelector(selectInRiproduzione);

  const inCorso = branoCorrente?.id === brano.id;

  const gestisciPlay = () => {
    if (inCorso) {
      dispatch(playPausa());
    } else {
      dispatch(playQueue({ brani: lista, indice }));
    }
  };

  return (
    <li className={`riga-brano ${inCorso ? 'in-corso' : ''}`}>
      <button
        type="button"
        className="btn-copertina-riga"
        onClick={gestisciPlay}
        aria-label={inCorso && inRiproduzione ? 'Pausa' : `Ascolta ${brano.title}`}
      >
        <img src={brano.album.cover_small} alt="" width="40" height="40" />
        <span className="icona-riga">{inCorso && inRiproduzione ? <FaPause /> : <FaPlay />}</span>
      </button>

      <div className="flex-grow-1 overflow-hidden">
        <button type="button" className="btn-titolo-riga text-truncate" onClick={gestisciPlay}>
          {brano.title}
        </button>
        <p className="mb-0 small text-truncate">
          {dettaglio === 'album' ? (
            <Link to={`/album/${brano.album.id}`} className="link-riga">
              {brano.album.title}
            </Link>
          ) : (
            <Link to={`/artista/${brano.artist.id}`} className="link-riga">
              {brano.artist.name}
            </Link>
          )}
        </p>
      </div>

      <span className="small testo-tenue">{formatTime(brano.duration)}</span>

      <button
        type="button"
        className={`btn-cuore ${piaciuto ? 'attivo' : ''}`}
        onClick={() => dispatch(toggleLike(brano))}
        aria-label={piaciuto ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
      >
        {piaciuto ? <FaHeart /> : <FaRegHeart />}
      </button>
    </li>
  );
};

/* lista dei brani delle pagine artista e album, dettaglio dice cosa scrivere sotto il titolo */
const ListaBrani = ({ brani, dettaglio }) => {
  return (
    <ol className="lista-brani">
      {brani.map((brano, i) => (
        <RigaBrano key={brano.id} brano={brano} lista={brani} indice={i} dettaglio={dettaglio} />
      ))}
    </ol>
  );
};

export default ListaBrani;
