import EmotionDetector from "../../emotionDetection/components/EmotionDetector";
import Player from "../components/Player";
import { useSong } from "../hooks/useSong";

const Home = () => {
  const { handleGetSong } = useSong();
  return (
    <div className="page-with-player">
      <EmotionDetector
        onClick={(emotion) => handleGetSong(emotion.toLowerCase())}
      />
      <Player />
    </div>
  );
};

export default Home;
