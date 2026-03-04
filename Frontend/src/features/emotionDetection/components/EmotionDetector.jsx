import { useEmotionDetection } from "../hooks/useEmotionDetection";
import "../styles/emotion-detector.scss";

const EMOTION_META = {
  happy: { color: "#22c55e" },
  sad: { color: "#60a5fa" },
  surprised: { color: "#a78bfa" },
  neutral: { color: "#94a3b8" },
  "no face detected": { color: "#ef4444" },
};

const getEmotionMeta = (e) =>
  EMOTION_META[(e ?? "").toLowerCase()] ?? { color: "#94a3b8" };

const EmotionDetector = ({ onClick = () => {} }) => {
  const { videoRef, emotion, detectEmotion, isReady } = useEmotionDetection();

  const handleClick = () => {
    const detected = detectEmotion();
    onClick(detected);
  };

  const meta = getEmotionMeta(emotion);

  return (
    <div className="detector">
      {/* Header */}
      <div className="detector__header">
        <h1>
          Mood<span>ify</span>
        </h1>
        <p>Let your face pick the music</p>
      </div>

      {/* Camera card */}
      <div className="detector__camera-card">
        <span className="detector__corner detector__corner--tl" />
        <span className="detector__corner detector__corner--tr" />
        <span className="detector__corner detector__corner--bl" />
        <span className="detector__corner detector__corner--br" />

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="detector__video"
        />
      </div>

      {/* Big emotion readout */}
      <div className="detector__emotion">
        <span className="detector__label" style={{ color: meta.color }}>
          {emotion ?? "—"}
        </span>
        <span
          className={`detector__status ${
            isReady ? "detector__status--ready" : "detector__status--loading"
          }`}
        >
          {isReady ? "Camera ready" : "Initialising camera…"}
        </span>
      </div>

      {/* CTA */}
      <button
        className="detector__btn"
        onClick={handleClick}
        disabled={!isReady}
      >
        Detect Emotion
      </button>
    </div>
  );
};

export default EmotionDetector;
