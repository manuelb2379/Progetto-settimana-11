import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

const Layout = () => {
  return (
    <div className="app">
      <Sidebar />

      {/* pagina aperta */}
      <main className="contenuto">
        <TopNav />
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;