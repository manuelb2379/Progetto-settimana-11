import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SongCarousel from '../components/SongCarousel';
import { caricaSezione } from '../redux/homeSlice';

const SEZIONI = [
  { chiave: 'rock', titolo: 'Rock Classics', query: 'queen' },
  { chiave: 'pop', titolo: 'Pop Culture', query: 'katyperry' },
  { chiave: 'hiphop', titolo: 'Hip Hop', query: 'eminem' },
];

const Home = () => {
  const dispatch = useDispatch();
  const sezioni = useSelector((state) => state.home.sezioni);

  // all'apertura della home chiede i brani delle tre sezioni
  useEffect(() => {
    SEZIONI.forEach(({ chiave, query }) => {
      dispatch(caricaSezione({ chiave, query }));
    });
  }, [dispatch]);

  return (
    <>
      {SEZIONI.map(({ chiave, titolo }) => (
        <SongCarousel
          key={chiave}
          titolo={titolo}
          brani={sezioni[chiave].brani}
          caricamento={sezioni[chiave].caricamento && sezioni[chiave].brani.length === 0}
          errore={sezioni[chiave].errore}
        />
      ))}
    </>
  );
};

export default Home;