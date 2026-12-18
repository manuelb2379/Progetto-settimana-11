import { Link, NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import { Button } from 'react-bootstrap';
import { FaHome, FaHeart } from 'react-icons/fa';
import Logo from '../Logo/Logo';
import FormRicerca from '../FormRicerca/FormRicerca';
import { selectNumeroPreferiti } from '../../redux/likedSlice';
import './Sidebar.css';

const Sidebar = () => {
  const numeroPreferiti = useSelector(selectNumeroPreferiti);

  return (
    <aside className="sidebar">
      <Link to="/" className="text-reset text-decoration-none mb-4">
        <Logo />
      </Link>

      {/* menu */}
      <nav className="d-flex flex-column gap-3 mb-4">
        <NavLink to="/" end className="link-menu">
          <FaHome className="me-2" />
          Home
        </NavLink>
        <NavLink to="/preferiti" className="link-menu">
          <FaHeart className="me-2" />
          Preferiti
          {numeroPreferiti > 0 && <span className="badge rounded-pill badge-accento ms-2">{numeroPreferiti}</span>}
        </NavLink>
      </nav>

      <FormRicerca />

      {/* bottoni solo grafici */}
      <div className="mt-auto d-grid gap-2">
        <Button className="badge-accento border-0 rounded-pill fw-bold">Sign Up</Button>
        <Button variant="outline-secondary" className="rounded-pill fw-bold">
          Login
        </Button>
        <p className="small text-center mt-2 mb-0">
          <a href="#" className="link-legale" onClick={(e) => e.preventDefault()}>
            Cookie Policy
          </a>
          {' | '}
          <a href="#" className="link-legale" onClick={(e) => e.preventDefault()}>
            Privacy
          </a>
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;