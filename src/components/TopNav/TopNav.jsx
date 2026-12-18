import { FaSun, FaMoon } from 'react-icons/fa';
import { useTema } from '../../context/TemaContext';
import './TopNav.css';

const VOCI = ['Trending', 'Podcast', 'Moods and genres', 'New releases', 'Discover'];

/* voci solo grafiche in cima alla pagina e bottone del tema */
const TopNav = () => {
  const { tema, cambiaTema } = useTema();

  return (
    <div className="top-nav d-flex align-items-center mb-4">
      <nav className="d-none d-md-flex justify-content-center gap-4 flex-grow-1">
        {VOCI.map((voce) => (
          <a key={voce} href="#" onClick={(e) => e.preventDefault()}>
            {voce}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="btn-tema ms-auto"
        onClick={cambiaTema}
        aria-label={tema === 'scuro' ? 'Passa al tema chiaro' : 'Passa al tema scuro'}
      >
        {tema === 'scuro' ? <FaSun /> : <FaMoon />}
      </button>
    </div>
  );
};

export default TopNav;