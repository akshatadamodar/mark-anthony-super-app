import axios from "axios";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export const getMovies = async (category) => {

  const response = await axios.get(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${category}`
  );

  return response.data.Search || [];
};