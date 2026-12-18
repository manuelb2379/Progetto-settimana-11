import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SongCarousel from '../../components/SongCarousel/SongCarousel';
import { caricaSezione } from '../../redux/homeSlice';
import { selectRecenti } from '../../redux/recentSlice';

/* per ogni genere gli artisti da cui prendere i brani più popolari */
const SEZIONI = [
  {
    chiave: 'rock',
    titolo: 'Rock Classics',
    artisti: ['Queen', 'AC/DC', 'Nirvana'],
  },
  {
    chiave: 'pop',
    titolo: 'Pop Culture',
    artisti: ['Katy Perry', 'Taylor Swift', 'Dua Lipa'],
  },
  {
    chiave: 'hiphop',
    titolo: 'Hip Hop',
    artisti: ['Eminem', 'Drake', 'Travis Scott'],
  },
];

const Home = () => {
  const dispatch = useDispatch();
  const sezioni = useSelector((state) => state.home.sezioni);
  const recenti = useSelector(selectRecenti);

  // all'apertura della home chiede i brani delle tre sezioni
  useEffect(() => {
    SEZIONI.forEach(({ chiave, artisti }) => {
      dispatch(caricaSezione({ chiave, artisti }));
    });
  }, [dispatch]);

  return (
    <>
      {recenti.length > 0 && <SongCarousel titolo="Ascoltati di recente" brani={recenti} />}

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