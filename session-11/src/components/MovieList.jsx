import { useEffect, useState } from "react";
import axios from "axios";

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState("");

  useEffect(() => {
    axios
      .get(
        "https://jsonplaceholder.typicode.com/posts"
      )
      .then((response) => {
        setMovies(
          response.data.slice(0, 5)
        );

        setLoading(false);
      })
      .catch(() => {
        setError(
          "Failed to load movies."
        );

        setLoading(false);
      });
  }, []);

  return (
    <div className="card">
      <h2>🎥 Trending Movies</h2>

      {loading && <p>Loading...</p>}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {!loading && !error && (
        <ul>
          {movies.map((movie) => (
            <li key={movie.id}>
              {movie.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MovieList;