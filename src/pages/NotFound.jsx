import { Link } from 'react-router';

const NotFound = () => {
  return (
    <section className="text-center py-5">
      <h1 className="display-1 fw-bold" style={{ color: 'var(--accento)' }}>
        404
      </h1>
      <p className="fs-5 mb-4">Questa pagina non esiste, forse il brano è finito prima del previsto.</p>
      <Link to="/" className="link-brano">
        Torna alla home
      </Link>
    </section>
  );
};

export default NotFound;