import { useContext } from "react";
import { SongContext } from "../song.context";
import { getSong } from "../services/song.service";

export const useSong = () => {
  const { song, setSong, loading, setLoading } = useContext(SongContext);

  const handleGetSong = async (mood) => {
    setLoading(true);
    const data = await getSong({ mood });
    setSong(data.song);
    setLoading(false);
  };

  return { song, loading, handleGetSong };
};
