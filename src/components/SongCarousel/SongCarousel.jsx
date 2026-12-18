import { Spinner, Alert } from 'react-bootstrap';
import Carosello from '../Carosello/Carosello';
import SongCard from '../SongCard/SongCard';

/* sezione della home con i brani su una riga che scorre in orizzontale */
const SongCarousel = ({ titolo, brani, caricamento = false, errore = null }) => {
  // mentre carica o se c'è un errore si vede solo il titolo con lo spinner o l'avviso
  if (caricamento || errore) {
    return (
      <section className="mb-5">
        <h2 className="fw-bold mb-3">{titolo}</h2>
        {caricamento && <Spinner animation="border" style={{ color: 'var(--accento)' }} />}
        {errore && <Alert variant="danger">{errore}</Alert>}
      </section>
    );
  }

  if (brani.length === 0) return null;

  return (
    <Carosello titolo={titolo}>
      {brani.map((brano, i) => (
        <div key={brano.id} className="cella-carosello">
          <SongCard brano={brano} lista={brani} indice={i} />
        </div>
      ))}
    </Carosello>
  );
};

export default SongCarousel;
