import { Routes, Route } from 'react-router';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home';
import SearchResults from './pages/SearchResults/SearchResults';
import Preferiti from './pages/Preferiti/Preferiti';
import Artista from './pages/Artista/Artista';
import Album from './pages/Album/Album';
import NotFound from './pages/NotFound/NotFound';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="preferiti" element={<Preferiti />} />
        <Route path="artista/:id" element={<Artista />} />
        <Route path="album/:id" element={<Album />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;