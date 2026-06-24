import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import { getMovies } from "../../api/movieApi";

import MovieCard from "../../components/MovieCard/MovieCard";
import MovieModal from "../../components/MovieModal/MovieModal";

import "./Movies.css";

function Movies() {
  const categories = useSelector(
    (state) => state.category.selectedCategories
  );

  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);

      let allMovies = [];

      for (const category of categories) {
        const data = await getMovies(category);

        allMovies = [...allMovies, ...data];
      }

      setMovies(allMovies);
      setError("");
    } catch (err) {
      setError("Failed to load movies");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="movies-page">
        <h1>Loading Movies...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movies-page">
        <h1>{error}</h1>
      </div>
    );
  }

  return (
    <div className="movies-page">
      <h1>Entertainment</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onClick={() => setSelectedMovie(movie)}
          />
        ))}
      </div>

      <MovieModal
        movie={selectedMovie}
        closeModal={() => setSelectedMovie(null)}
      />
    </div>
  );
}

export default Movies;