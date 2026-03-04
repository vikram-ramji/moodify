import axios from "axios";

const api = axios.create({
  baseURL: "https://moodify-c90z.onrender.com/api/songs",
});

export const getSong = async ({ mood }) => {
  const response = await api.get(`?mood=${mood}`);
  return response.data;
};
