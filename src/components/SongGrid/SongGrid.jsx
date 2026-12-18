import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import SongCard from '../SongCard/SongCard';

/* titolo della sezione, stato della richiesta e griglia delle card, children va sotto la griglia */
const SongGrid = ({
  titolo,
  brani,
  caricamento = false,
  errore = null,
  messaggioVuoto = 'Nessun brano da mostrare.',
  children,
}) => {
  return (
    <section className="mb-5">
      {titolo && <h2 className="fw-bold mb-3">{titolo}</h2>}

      {caricamento && <Spinner animation="border" style={{ color: 'var(--accento)' }} />}

      {errore && <Alert variant="danger">{errore}</Alert>}

      {!caricamento && !errore && brani.length === 0 && <p>{messaggioVuoto}</p>}

      {!caricamento && !errore && brani.length > 0 && (
        <Row xs={2} md={4} xl={5} xxl={6} className="g-3">
          {brani.map((brano, i) => (
            <Col key={brano.id}>
              <SongCard brano={brano} lista={brani} indice={i} />
            </Col>
          ))}
        </Row>
      )}

      {children}
    </section>
  );
};

export default SongGrid;