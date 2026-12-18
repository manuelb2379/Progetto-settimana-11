import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from 'react-bootstrap';
import { FaTrash, FaPlay } from 'react-icons/fa';
import SongGrid from '../../components/SongGrid/SongGrid';
import { selectPreferiti, svuotaPreferiti } from '../../redux/likedSlice';
import { playQueue } from '../../redux/playerSlice';
import { durataTotale } from '../../utils/formato';

const Preferiti = () => {
  const dispatch = useDispatch();
  const preferiti = useSelector(selectPreferiti);

  /* chiede conferma prima di togliere tutti i preferiti */
  const gestisciSvuota = () => {
    if (window.confirm('Vuoi togliere tutti i brani dai preferiti?')) {
      dispatch(svuotaPreferiti());
    }
  };

  return (
    <>
      <h1 className="fw-bold mb-2">I tuoi preferiti</h1>

      {preferiti.length === 0 ? (
        <p>
          Nessun brano tra i preferiti: tocca il cuore sotto un brano per salvarlo.{' '}
          <Link to="/" className="link-brano">
            Torna alla home
          </Link>
        </p>
      ) : (
        <>
          {/* riepilogo */}
          <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
            <span style={{ color: 'var(--testo-tenue)' }}>
              {preferiti.length} {preferiti.length === 1 ? 'brano' : 'brani'} · {durataTotale(preferiti)}
            </span>
            <Button
              size="sm"
              className="badge-accento border-0 rounded-pill fw-bold"
              onClick={() => dispatch(playQueue({ brani: preferiti, indice: 0 }))}
            >
              <FaPlay className="me-2" />
              Riproduci tutti
            </Button>
            <Button variant="outline-danger" size="sm" className="rounded-pill" onClick={gestisciSvuota}>
              <FaTrash className="me-2" />
              Svuota
            </Button>
          </div>

          <SongGrid brani={preferiti} />
        </>
      )}
    </>
  );
};

export default Preferiti;