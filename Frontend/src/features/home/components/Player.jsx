import { useRef, useState, useEffect } from "react";
import { useSong } from "../hooks/useSong";
import "../styles/player.scss";

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2];

const formatTime = (seconds) => {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

// ── Inline SVG icons ─────────────────────────────────────────────────────────

const PlayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PauseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const Forward5Icon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 13c0 3.31-2.69 6-6 6s-6-2.69-6-6 2.69-6 6-6v4l5-5-5-5v4c-4.42 0-8 3.58-8 8s3.58 8 8 8 8-3.58 8-8h-2z" />
    <text
      x="9.5"
      y="14.5"
      fontSize="5.5"
      fontWeight="bold"
      fill="currentColor"
      fontFamily="sans-serif"
    >
      +5
    </text>
  </svg>
);

const Replay5Icon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 13c0 3.31 2.69 6 6 6s6-2.69 6-6-2.69-6-6-6v4L7 6l5-5v4c4.42 0 8 3.58 8 8s-3.58 8-8 8-8-3.58-8-8H6z" />
    <text
      x="9.5"
      y="14.5"
      fontSize="5.5"
      fontWeight="bold"
      fill="currentColor"
      fontFamily="sans-serif"
    >
      -5
    </text>
  </svg>
);

const VolumeIcon = ({ muted }) =>
  muted ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.26l2.45 2.45c.03-.2.05-.41.05-.68zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06A8.99 8.99 0 0 0 17.73 18L19 19.27 20.27 18 5.27 3 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  );

// ─────────────────────────────────────────────────────────────────────────────

const Player = () => {
  const { song, loading } = useSong();
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Reset player when a new song loads
  useEffect(() => {
    if (song && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  }, [song]);

  // ── Audio event handlers ──────────────────────────────────────────────────

  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
    setPlaying(false);
    setCurrentTime(0);
    audioRef.current.playbackRate = speed;
  };

  const handleEnded = () => {
    setPlaying(false);
    setCurrentTime(0);
  };

  // ── Controls ──────────────────────────────────────────────────────────────

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying((prev) => !prev);
  };

  const skip = (seconds) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.min(
      Math.max(audioRef.current.currentTime + seconds, 0),
      duration,
    );
  };

  const handleSeek = (e) => {
    const value = Number(e.target.value);
    if (!audioRef.current) return;
    audioRef.current.currentTime = value;
    setCurrentTime(value);
  };

  const handleVolume = (e) => {
    const value = Number(e.target.value);
    if (!audioRef.current) return;
    audioRef.current.volume = value;
    setVolume(value);
    if (value === 0) setMuted(true);
    else setMuted(false);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    const next = !muted;
    audioRef.current.muted = next;
    setMuted(next);
  };

  const handleSpeedChange = (e) => {
    const value = Number(e.target.value);
    if (!audioRef.current) return;
    audioRef.current.playbackRate = value;
    setSpeed(value);
  };

  // ── Derived values ────────────────────────────────────────────────────────

  const progress = duration ? (currentTime / duration) * 100 : 0;
  const volPct = (muted ? 0 : volume) * 100;
  const fill = (pct) =>
    `linear-gradient(to right, #dd820b ${pct}%, #2e2e2e ${pct}%)`;

  // ── Render ────────────────────────────────────────────────────────────────

  if (!song && !loading) return null;

  return (
    <div className="player-bar">
      {song && (
        <audio
          ref={audioRef}
          src={song.url}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
        />
      )}

      {/* ── Left: thumbnail + meta ── */}
      <div className="player-bar__left">
        {song?.posterUrl ? (
          <div className="player-bar__thumb">
            <img src={song.posterUrl} alt={song.title} />
          </div>
        ) : (
          <div className="player-bar__thumb--placeholder">🎵</div>
        )}
        <div className="player-bar__meta">
          <span className="player-bar__title">
            {loading ? "Loading…" : (song?.title ?? "—")}
          </span>
          {song?.mood && <span className="player-bar__mood">{song.mood}</span>}
        </div>
      </div>

      {/* ── Center: controls + seek ── */}
      <div className="player-bar__center">
        <div className="player-bar__controls">
          <button
            className="player-bar__btn player-bar__btn--skip"
            onClick={() => skip(-5)}
            disabled={!song}
            title="Rewind 5s"
          >
            <Replay5Icon />
            <span>-5s</span>
          </button>

          <button
            className="player-bar__btn player-bar__btn--play"
            onClick={togglePlay}
            disabled={!song}
            title={playing ? "Pause" : "Play"}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>

          <button
            className="player-bar__btn player-bar__btn--skip"
            onClick={() => skip(5)}
            disabled={!song}
            title="Forward 5s"
          >
            <Forward5Icon />
            <span>+5s</span>
          </button>
        </div>

        <div className="player-bar__progress">
          <span className="player-bar__time">{formatTime(currentTime)}</span>
          <input
            type="range"
            className="player-bar__seek"
            min={0}
            max={duration || 0}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            disabled={!song}
            style={{ background: fill(progress) }}
          />
          <span className="player-bar__time">{formatTime(duration)}</span>
        </div>
      </div>

      {/* ── Right: speed + volume ── */}
      <div className="player-bar__right">
        <div className="player-bar__speed">
          <label htmlFor="pb-speed">Speed</label>
          <select
            id="pb-speed"
            value={speed}
            onChange={handleSpeedChange}
            disabled={!song}
          >
            {SPEED_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}x
              </option>
            ))}
          </select>
        </div>

        <div className="player-bar__volume">
          <button
            className="player-bar__btn"
            onClick={toggleMute}
            title={muted ? "Unmute" : "Mute"}
          >
            <VolumeIcon muted={muted} />
          </button>
          <input
            type="range"
            className="player-bar__vol-slider"
            min={0}
            max={1}
            step={0.02}
            value={muted ? 0 : volume}
            onChange={handleVolume}
            style={{ background: fill(volPct) }}
          />
        </div>
      </div>
    </div>
  );
};

export default Player;
