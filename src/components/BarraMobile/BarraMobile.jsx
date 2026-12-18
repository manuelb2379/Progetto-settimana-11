import { Link, NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import { FaHome, FaHeart } from 'react-icons/fa';
import Logo from '../Logo/Logo';
import FormRicerca from '../FormRicerca/FormRicerca';
import { selectNumeroPreferiti } from '../../redux/likedSlice';
import './BarraMobile.css';

/* barra in alto che prende il posto della sidebar sugli schermi stretti */
const BarraMobile = () => {
  const numeroPreferiti = useSelector(selectNumeroPreferiti);

  return (
    <header className="barra-mobile">
      {/* logo e menu */}
      <div className="d-flex justify-content-between align-items-center mb-2">
        <Link to="/" className="text-reset text-decoration-none">
          <Logo />
        </Link>

        <nav className="d-flex gap-3">
          <NavLink to="/" end className="link-menu" aria-label="Home">
            <FaHome />
            <span className="d-none d-sm-inline ms-1">Home</span>
          </NavLink>
          <NavLink to="/preferiti" className="link-menu" aria-label="Preferiti">
            <FaHeart />
            <span className="d-none d-sm-inline ms-1">Preferiti</span>
            {numeroPreferiti > 0 && <span className="badge rounded-pill badge-accento ms-1">{numeroPreferiti}</span>}
          </NavLink>
        </nav>
      </div>

      <FormRicerca />
    </header>
  );
};

export default BarraMobile;
