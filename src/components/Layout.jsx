import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import BarraMobile from './BarraMobile';
import TopNav from './TopNav';

const Layout = () => {
  return (
    <div className="app">
      <Sidebar />
      <BarraMobile />

      {/* pagina aperta */}
      <main className="contenuto">
        <TopNav />
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;