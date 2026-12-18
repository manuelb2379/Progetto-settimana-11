import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import BarraMobile from './BarraMobile';
import PlayerBar from './PlayerBar';
import { useTema } from '../context/TemaContext';
import TopNav from './TopNav';

const Layout = () => {
  const { tema } = useTema();

  return (
    <div className={`app ${tema}`}>
      <Sidebar />
      <BarraMobile />

      {/* pagina aperta */}
      <main className="contenuto">
        <TopNav />
        <Outlet />
      </main>

      <PlayerBar />
    </div>
  );
};

export default Layout;