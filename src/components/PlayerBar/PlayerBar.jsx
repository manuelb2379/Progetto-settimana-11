import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form } from 'react-bootstrap';
import { FaPlay, FaPause, FaStepBackward, FaStepForward, FaVolumeUp, FaVolumeMute, FaRandom, FaRedo } from 'react-icons/fa';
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

  const audio = useRef(null);
  const [tempo, setTempo] = useState(0);
  const [durata, setDurata] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muto, setMuto] = useState(false);
  const [trascinando, setTrascinando] = useState(false);
  const [volumeAperto, setVolumeAperto] = useState(false); // volume verticale del telefono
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

  /* stesso cambio di volume per il cursore orizzontale e per quello verticale */
  const cambiaVolume = (e) => {
    setVolume(Number(e.target.value));
    setMuto(false);
  };

  return (
    <footer className="player-bar">
      <audio
        ref={audio}
        src={anteprima}
        onTimeUpdate={(e) => setTempo(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDurata(e.currentTarget.duration)}
        onEnded={gestisciFine}
      />

      {/* copertina del brano, o quadrato grigio se non c'è */}
      <div className="player-copertina">
        {brano ? (
          <img src={brano.album.cover_small} alt="" width="56" height="56" className="rounded d-block" />
        ) : (
          <div className="copertina-vuota" />
        )}
      </div>

      {/* titolo e artista, sul telefono vanno sotto la copertina e i comandi */}
      <div className="player-testo">
        <p className={`mb-0 fw-bold ${brano ? 'text-truncate' : 'small'}`}>
          {brano?.title ?? 'Seleziona un brano da riprodurre'}
        </p>
        {brano && (
          <p className="mb-0 small text-truncate" style={{ color: 'var(--testo-tenue)' }}>
            {brano.artist.name}
          </p>
        )}
      </div>

      {/* comandi e avanzamento */}
      <div className="player-comandi">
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
            {/* range normale del browser e non quello di bootstrap, che in verticale sposta il pallino di lato */}
            <input
              type="range"
              className="range-verticale"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={cambiaVolume}
              aria-label="Volume"
              aria-valuetext={`${percentualeVolume}%`}
            />
          </div>
        )}
      </div>

      {/* volume */}
      <div className="player-volume d-flex align-items-center gap-2">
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
      </div>
    </footer>
  );
};

export default PlayerBar;
