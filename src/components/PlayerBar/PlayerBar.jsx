import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Modal } from 'react-bootstrap';
import {
  FaPlay,
  FaPause,
  FaStepBackward,
  FaStepForward,
  FaVolumeUp,
  FaVolumeMute,
  FaRandom,
  FaRedo,
  FaChevronDown,
} from 'react-icons/fa';
import {
  playPausa,
  avanti,
  branoAscoltato,
  indietro,
  toggleRipeti,
  toggleCasuale,
  selectBranoCorrente,
  selectInRiproduzione,
  selectHaPrecedente,
  selectHaSuccessivo,
  selectRipeti,
  selectCasuale,
} from '../../redux/playerSlice';
import { useGetBranoQuery } from '../../redux/deezerApi';
import { anteprimaScaduta } from '../../api/deezer';
import { formatTime } from '../../utils/formato';
import { useTema } from '../../context/TemaContext';
import './PlayerBar.css';

/* barra del player fissa in basso, sempre visibile anche prima di scegliere un brano */
const PlayerBar = () => {
  const dispatch = useDispatch();
  const brano = useSelector(selectBranoCorrente);
  const inRiproduzione = useSelector(selectInRiproduzione);
  const haPrecedente = useSelector(selectHaPrecedente);
  const haSuccessivo = useSelector(selectHaSuccessivo);
  const ripeti = useSelector(selectRipeti);
  const casuale = useSelector(selectCasuale);
  const { tema } = useTema();

  const audio = useRef(null);
  const [tempo, setTempo] = useState(0);
  const [durata, setDurata] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muto, setMuto] = useState(false);
  const [trascinando, setTrascinando] = useState(false);
  const [volumeAperto, setVolumeAperto] = useState(false); // volume verticale del telefono
  const [trascinaVolume, setTrascinaVolume] = useState(false);
  const [modaleAperto, setModaleAperto] = useState(false); // player a tutto schermo
  const [spostamento, setSpostamento] = useState(0); // quanto è stata trascinata in giù la copertina grande
  const inizioTrascinamento = useRef(null);
  const [trascinaBarra, setTrascinaBarra] = useState(false);
  const [puntoBarra, setPuntoBarra] = useState(0); // da 0 a 1, dove si trova il pallino mentre lo si trascina

  // i brani salvati (preferiti e recenti) hanno spesso l'anteprima scaduta: in quel caso se ne chiede una nuova
  const scaduta = anteprimaScaduta(brano?.preview);
  const { data: branoAggiornato } = useGetBranoQuery(brano?.id, { skip: !brano || !scaduta });
  const anteprima = scaduta ? branoAggiornato?.preview : brano?.preview;

  // ogni brano che parte finisce negli ascoltati di recente, anche con avanti, indietro e casuale
  useEffect(() => {
    if (brano) dispatch(branoAscoltato(brano));
  }, [brano, dispatch]);

  // l'audio segue lo stato di redux: parte, si ferma o cambia brano
  useEffect(() => {
    if (!audio.current || !anteprima) return;

    if (inRiproduzione) {
      audio.current.play().catch(() => {}); // il play viene interrotto se si cambia brano prima che parta
    } else {
      audio.current.pause();
    }
  }, [anteprima, inRiproduzione]);

  useEffect(() => {
    if (!audio.current) return;
    audio.current.volume = volume;
    audio.current.muted = muto;
  }, [volume, muto, brano]);

  /* posizione del mouse o del dito sulla barra, tra 0 e 1 anche se si esce dai bordi */
  const puntoDa = (e) => {
    const barra = e.currentTarget.getBoundingClientRect();
    return Math.min(Math.max((e.clientX - barra.left) / barra.width, 0), 1);
  };

  /* si preme sulla barra: il pallino va lì e lo si può trascinare */
  const iniziaTrascinamento = (e) => {
    if (!brano || !durata) return;
    e.currentTarget.setPointerCapture(e.pointerId); // la barra continua a ricevere il movimento anche fuori dai suoi bordi
    setTrascinaBarra(true);
    setPuntoBarra(puntoDa(e));
  };

  const trascina = (e) => {
    if (trascinaBarra) setPuntoBarra(puntoDa(e));
  };

  /* si lascia: il brano salta al punto scelto */
  const fineTrascinamento = (e) => {
    if (!trascinaBarra) return;
    const nuovoTempo = puntoDa(e) * durata;
    audio.current.currentTime = nuovoTempo;
    setTempo(nuovoTempo);
    setTrascinaBarra(false);
  };

  /* con le frecce della tastiera si va avanti e indietro di 5 secondi */
  const tastiBarra = (e) => {
    if (!brano || !durata) return;
    if (e.key === 'ArrowRight') audio.current.currentTime = Math.min(tempo + 5, durata);
    if (e.key === 'ArrowLeft') audio.current.currentTime = Math.max(tempo - 5, 0);
  };

  /* fine del brano: con ripeti ricomincia, altrimenti passa al prossimo */
  const gestisciFine = () => {
    if (ripeti) {
      audio.current.currentTime = 0;
      audio.current.play().catch(() => {});
    } else {
      dispatch(avanti());
    }
  };

  // mentre si trascina conta il pallino, altrimenti il tempo dell'audio
  const tempoMostrato = trascinaBarra ? puntoBarra * durata : tempo;
  const avanzamento = durata > 0 ? (tempoMostrato / durata) * 100 : 0;
  const percentualeVolume = Math.round(volume * 100);

  const riempimentoVolume = muto ? 0 : percentualeVolume; // parte verde del cursore

  /* stesso cambio di volume per il cursore orizzontale e per quello verticale */
  const cambiaVolume = (e) => {
    setVolume(Number(e.target.value));
    setMuto(false);
  };

  /* volume verticale del telefono: in basso è 0, in alto è 1 */
  const volumeDa = (e) => {
    const cursore = e.currentTarget.getBoundingClientRect();
    return Math.min(Math.max((cursore.bottom - e.clientY) / cursore.height, 0), 1);
  };

  const iniziaVolume = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setTrascinaVolume(true);
    setVolume(volumeDa(e));
    setMuto(false);
  };

  const muoviVolume = (e) => {
    if (trascinaVolume) setVolume(volumeDa(e));
  };

  /* frecce su e giù per cambiare il volume del 5% */
  const tastiVolume = (e) => {
    if (e.key === 'ArrowUp') setVolume((attuale) => Math.min(attuale + 0.05, 1));
    if (e.key === 'ArrowDown') setVolume((attuale) => Math.max(attuale - 0.05, 0));
  };

  /* apre il player grande e aggiunge una voce alla cronologia, così il tasto indietro del telefono lo chiude invece di cambiare pagina */
  const apriModale = () => {
    setModaleAperto(true);
    window.history.pushState({ ...window.history.state, playerAperto: true }, '');
  };

  /* chiude il player grande: se c'è la nostra voce nella cronologia si torna indietro e ci pensa popstate */
  const chiudiModale = () => {
    if (window.history.state?.playerAperto) {
      window.history.back();
    } else {
      setModaleAperto(false);
    }
  };

  // tasto indietro del telefono o del browser mentre il player grande è aperto
  useEffect(() => {
    if (!modaleAperto) return;

    const allIndietro = () => setModaleAperto(false);
    window.addEventListener('popstate', allIndietro);

    return () => window.removeEventListener('popstate', allIndietro);
  }, [modaleAperto]);

  /* copertina grande trascinata col dito verso il basso: oltre 120px il player si chiude */
  const iniziaChiusura = (e) => {
    if (e.pointerType !== 'touch') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    inizioTrascinamento.current = e.clientY;
  };

  const trascinaChiusura = (e) => {
    if (inizioTrascinamento.current === null) return;
    setSpostamento(Math.max(e.clientY - inizioTrascinamento.current, 0)); // solo verso il basso
  };

  const fineChiusura = () => {
    if (inizioTrascinamento.current === null) return;
    if (spostamento > 120) chiudiModale();
    inizioTrascinamento.current = null;
    setSpostamento(0);
  };

  /* pezzi usati sia nella barra in basso sia nel player a tutto schermo */
  const comandi = (
    <div className="comandi-player d-flex justify-content-center align-items-center gap-3 mb-1">
      <button
        type="button"
        className={`btn-player ${casuale ? 'attivo' : ''}`}
        onClick={() => dispatch(toggleCasuale())}
        aria-label="Riproduzione casuale"
        aria-pressed={casuale}
      >
        <FaRandom />
      </button>
      <button type="button" className="btn-player" onClick={() => dispatch(indietro())} disabled={!haPrecedente} aria-label="Brano precedente">
        <FaStepBackward />
      </button>
      <button type="button" className="btn-player btn-play" onClick={() => dispatch(playPausa())} disabled={!brano} aria-label={inRiproduzione ? 'Pausa' : 'Play'}>
        {inRiproduzione ? <FaPause /> : <FaPlay />}
      </button>
      <button type="button" className="btn-player" onClick={() => dispatch(avanti())} disabled={!haSuccessivo} aria-label="Brano successivo">
        <FaStepForward />
      </button>
      <button
        type="button"
        className={`btn-player ${ripeti ? 'attivo' : ''}`}
        onClick={() => dispatch(toggleRipeti())}
        aria-label="Ripeti il brano"
        aria-pressed={ripeti}
      >
        <FaRedo />
      </button>
    </div>
  );

  const avanzamentoBrano = (
    <div className="d-flex align-items-center gap-2 small">
      <span>{formatTime(tempoMostrato)}</span>
      <div
        className={`barra-avanzamento ${trascinaBarra ? 'trascinando' : ''}`}
        role="slider"
        tabIndex={brano ? 0 : -1}
        aria-label="Avanzamento del brano"
        aria-valuemin={0}
        aria-valuemax={Math.round(durata)}
        aria-valuenow={Math.round(tempoMostrato)}
        aria-valuetext={formatTime(tempoMostrato)}
        onPointerDown={iniziaTrascinamento}
        onPointerMove={trascina}
        onPointerUp={fineTrascinamento}
        onPointerCancel={() => setTrascinaBarra(false)}
        onKeyDown={tastiBarra}
      >
        <div className="traccia-barra">
          <div className="barra-piena" style={{ width: `${avanzamento}%` }} />
        </div>
        {brano && <span className="pallino-barra" style={{ left: `${avanzamento}%` }} />}
      </div>
      <span>{formatTime(brano?.duration)}</span>
    </div>
  );

  const volumeOrizzontale = (
    <>
      <button type="button" className="btn-player" onClick={() => setMuto(!muto)} aria-label={muto ? 'Attiva audio' : 'Togli audio'}>
        {muto || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
      </button>
      <div className="contenitore-volume">
        {/* percentuale visibile solo mentre si trascina */}
        {trascinando && (
          <span className="etichetta-volume" style={{ left: `calc(0.5rem + (100% - 1rem) * ${volume})` }}>
            {percentualeVolume}%
          </span>
        )}
        <Form.Range
          className="range-volume"
          style={{ '--riempimento': `${riempimentoVolume}%` }}
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={cambiaVolume}
          onPointerDown={() => setTrascinando(true)}
          onPointerUp={() => setTrascinando(false)}
          onPointerCancel={() => setTrascinando(false)}
          aria-label="Volume"
          aria-valuetext={`${percentualeVolume}%`}
        />
      </div>
    </>
  );

  return (
    <footer className="player-bar">
      <audio
        ref={audio}
        src={anteprima}
        onTimeUpdate={(e) => setTempo(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDurata(e.currentTarget.duration)}
        onEnded={gestisciFine}
      />

      {/* copertina e titolo aprono il player a tutto schermo */}
      <button
        type="button"
        className="player-copertina btn-apri-player"
        onClick={apriModale}
        disabled={!brano}
        aria-label="Apri il player a tutto schermo"
      >
        {brano ? (
          <img src={brano.album.cover_small} alt="" width="56" height="56" className="rounded d-block" />
        ) : (
          <span className="copertina-vuota d-block" />
        )}
      </button>

      {/* titolo e artista, sul telefono vanno sotto la copertina e i comandi */}
      <button type="button" className="player-testo btn-apri-player" onClick={apriModale} disabled={!brano}>
        <span className={`d-block fw-bold ${brano ? 'text-truncate' : 'small'}`}>
          {brano?.title ?? 'Seleziona un brano da riprodurre'}
        </span>
        {brano && <span className="d-block small text-truncate testo-tenue">{brano.artist.name}</span>}
      </button>

      {/* comandi e avanzamento */}
      <div className="player-comandi">
        {comandi}
        {avanzamentoBrano}
      </div>

      {/* volume del telefono, a destra dei comandi: il bottone apre un cursore verticale sopra il player */}
      <div className="volume-mobile">
        <button
          type="button"
          className={`btn-player ${volumeAperto ? 'attivo' : ''}`}
          onClick={() => setVolumeAperto(!volumeAperto)}
          aria-label="Volume"
          aria-expanded={volumeAperto}
        >
          {muto || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
        </button>

        {volumeAperto && (
          <div className="popup-volume">
            <span className="small fw-bold">{percentualeVolume}%</span>
            {/* cursore fatto a mano: si trascina dal basso verso l'alto e la parte verde segue il volume */}
            <div
              className="cursore-verticale"
              role="slider"
              tabIndex={0}
              aria-label="Volume"
              aria-orientation="vertical"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percentualeVolume}
              onPointerDown={iniziaVolume}
              onPointerMove={muoviVolume}
              onPointerUp={() => setTrascinaVolume(false)}
              onPointerCancel={() => setTrascinaVolume(false)}
              onKeyDown={tastiVolume}
            >
              <div className="traccia-verticale">
                <div className="riempimento-verticale" style={{ height: `${riempimentoVolume}%` }} />
              </div>
              <span className="pallino-verticale" style={{ bottom: `${riempimentoVolume}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* volume */}
      <div className="player-volume d-flex align-items-center gap-2">{volumeOrizzontale}</div>

      {/* player a tutto schermo, con gli stessi comandi della barra */}
      <Modal
        show={modaleAperto && Boolean(brano)}
        onHide={chiudiModale}
        fullscreen
        contentClassName={`app ${tema} modale-player`}
        aria-label="Player a tutto schermo"
      >
        {brano && (
          <Modal.Body className="d-flex flex-column align-items-center justify-content-center">
            <button type="button" className="btn-player btn-chiudi-modale" onClick={chiudiModale} aria-label="Chiudi">
              <FaChevronDown />
            </button>

            {/* mentre si trascina, tutto il contenuto scende e sbiadisce */}
            <div
              className={`contenuto-modale ${inizioTrascinamento.current !== null ? 'trascinando' : ''}`}
              style={{ transform: `translateY(${spostamento}px)`, opacity: 1 - spostamento / 400 }}
            >
              <img
                src={brano.album.cover_big}
                alt={`Copertina di ${brano.album.title}`}
                className="copertina-modale mb-4"
                draggable={false}
                onPointerDown={iniziaChiusura}
                onPointerMove={trascinaChiusura}
                onPointerUp={fineChiusura}
                onPointerCancel={fineChiusura}
              />

              <h2 className="h4 fw-bold mb-1 text-truncate">{brano.title}</h2>
              <p className="testo-tenue mb-4 text-truncate">{brano.artist.name}</p>

              <div className="mb-3">{avanzamentoBrano}</div>
              {comandi}

              <div className="volume-modale d-flex align-items-center gap-2 mt-4">{volumeOrizzontale}</div>
            </div>
          </Modal.Body>
        )}
      </Modal>
    </footer>
  );
};

export default PlayerBar;
