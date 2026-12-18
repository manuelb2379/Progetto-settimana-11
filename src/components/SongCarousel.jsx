import { useRef } from 'react';
import { Spinner, Alert } from 'react-bootstrap';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import SongCard from './SongCard';

/* sezione della home con i brani su una riga che scorre in orizzontale */
const SongCarousel = ({ titolo, brani, caricamento = false, errore = null }) => {
  const riga = useRef(null);

  /* sposta la riga di quasi una schermata, verso destra con 1 e verso sinistra con -1 */
  const scorri = (direzione) => {
    const larghezza = riga.current.clientWidth;
    riga.current.scrollBy({ left: direzione * larghezza * 0.8, behavior: 'smooth' });
  };

  return (
    <section className="mb-5">
      {/* titolo e frecce */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold mb-0">{titolo}</h2>

        {brani.length > 0 && (
          <div className="d-flex gap-2">
            <button type="button" className="btn-freccia" onClick={() => scorri(-1)} aria-label="Brani precedenti">
              <FaChevronLeft />
            </button>
            <button type="button" className="btn-freccia" onClick={() => scorri(1)} aria-label="Brani successivi">
              <FaChevronRight />
            </button>
          </div>
        )}
      </div>

      {caricamento && <Spinner animation="border" style={{ color: 'var(--accento)' }} />}

      {errore && <Alert variant="danger">{errore}</Alert>}

      {/* riga dei brani */}
      {!caricamento && !errore && brani.length > 0 && (
        <div className="riga-carosello" ref={riga}>
          {brani.map((brano, i) => (
            <div key={brano.id} className="cella-carosello">
              <SongCard brano={brano} lista={brani} indice={i} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default SongCarousel;
