import { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Carosello.css';

/* titolo con le frecce e riga che scorre in orizzontale, le celle arrivano come children */
const Carosello = ({ titolo, children }) => {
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

        <div className="d-flex gap-2">
          <button type="button" className="btn-freccia" onClick={() => scorri(-1)} aria-label="Indietro">
            <FaChevronLeft />
          </button>
          <button type="button" className="btn-freccia" onClick={() => scorri(1)} aria-label="Avanti">
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className="riga-carosello" ref={riga}>
        {children}
      </div>
    </section>
  );
};

export default Carosello;
