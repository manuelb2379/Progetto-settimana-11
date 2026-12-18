import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form } from 'react-bootstrap';
import { FaPlay, FaPause, FaStepBackward, FaStepForward, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import {
  playPausa,
  avanti,
  indietro,
  selectBranoCorrente,
  selectInRiproduzione,
  selectHaPrecedente,
  selectHaSuccessivo,
} from '../redux/playerSlice';
import { formatTime } from '../utils/formato';

/* barra del player fissa in basso, compare quando parte il primo brano */
const PlayerBar = () => {
  const dispatch = useDispatch();
  const brano = useSelector(selectBranoCorrente);
  const inRiproduzione = useSelector(selectInRiproduzione);
  const haPrecedente = useSelector(selectHaPrecedente);
  const haSuccessivo = useSelector(selectHaSuccessivo);

  const audio = useRef(null);
  const [tempo, setTempo] = useState(0);
  const [durata, setDurata] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muto, setMuto] = useState(false);

  // l'audio segue lo stato di redux: parte, si ferma o cambia brano
  useEffect(() => {
    if (!audio.current) return;

    if (inRiproduzione) {
      audio.current.play().catch(() => {}); // il play viene interrotto se si cambia brano prima che parta
    } else {
      audio.current.pause();
    }
  }, [brano, inRiproduzione]);

  useEffect(() => {
    if (!audio.current) return;
    audio.current.volume = volume;
    audio.current.muted = muto;
  }, [volume, muto, brano]);

  if (!brano) return null;

  /* click sulla barra: salta al punto cliccato */
  const cambiaPunto = (e) => {
    const barra = e.currentTarget.getBoundingClientRect();
    const percentuale = (e.clientX - barra.left) / barra.width;
    audio.current.currentTime = percentuale * durata;
  };

  const avanzamento = durata > 0 ? (tempo / durata) * 100 : 0;

  return (
    <footer className="player-bar">
      <audio
        ref={audio}
        src={brano.preview}
        onTimeUpdate={(e) => setTempo(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDurata(e.currentTarget.duration)}
        onEnded={() => dispatch(avanti())}
      />

      {/* brano in corso */}
      <div className="d-flex align-items-center gap-2 overflow-hidden">
        <img src={brano.album.cover_small} alt="" width="48" height="48" className="rounded" />
        <div className="overflow-hidden">
          <p className="mb-0 fw-bold text-truncate">{brano.title}</p>
          <p className="mb-0 small text-truncate" style={{ color: 'var(--testo-tenue)' }}>
            {brano.artist.name}
          </p>
        </div>
      </div>

      {/* comandi e avanzamento */}
      <div>
        <div className="d-flex justify-content-center align-items-center gap-3 mb-1">
          <button type="button" className="btn-player" onClick={() => dispatch(indietro())} disabled={!haPrecedente} aria-label="Brano precedente">
            <FaStepBackward />
          </button>
          <button type="button" className="btn-player btn-play" onClick={() => dispatch(playPausa())} aria-label={inRiproduzione ? 'Pausa' : 'Play'}>
            {inRiproduzione ? <FaPause /> : <FaPlay />}
          </button>
          <button type="button" className="btn-player" onClick={() => dispatch(avanti())} disabled={!haSuccessivo} aria-label="Brano successivo">
            <FaStepForward />
          </button>
        </div>

        <div className="d-flex align-items-center gap-2 small">
          <span>{formatTime(tempo)}</span>
          <div className="barra-avanzamento" onClick={cambiaPunto}>
            <div className="barra-piena" style={{ width: `${avanzamento}%` }} />
          </div>
          <span>{formatTime(durata)}</span>
        </div>
      </div>

      {/* volume */}
      <div className="player-volume d-flex align-items-center gap-2">
        <button type="button" className="btn-player" onClick={() => setMuto(!muto)} aria-label={muto ? 'Attiva audio' : 'Togli audio'}>
          {muto || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
        </button>
        <Form.Range min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} aria-label="Volume" />
      </div>
    </footer>
  );
};

export default PlayerBar;
