import "./MovieModal.css";

function MovieModal({ movie, closeModal }) {

  if (!movie) return null;

  return (
    <div className="modal-overlay">

      <div className="modal">

        <button
          className="close-btn"
          onClick={closeModal}
        >
          X
        </button>

        <img
          src={movie.Poster}
          alt={movie.Title}
        />

        <h2>{movie.Title}</h2>

        <p>Year : {movie.Year}</p>

        <p>Type : {movie.Type}</p>

      </div>

    </div>
  );
}

export default MovieModal;