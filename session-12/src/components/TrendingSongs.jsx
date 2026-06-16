import { useEffect, useState } from "react";

function TrendingSongs() {
  const [songs, setSongs] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] =
    useState(false);

  const fetchSongs = async () => {
    try {
      setLoading(true);
      setError(false);

      const response =
        await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch songs"
        );
      }

      const data =
        await response.json();

      setSongs(data.slice(0, 3));
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  return (
    <div className="card">
      <h2>🎵 Trending Songs</h2>

      {loading && (
        <p>Loading...</p>
      )}

      {error ? (
        <>
          <p className="error">
            Error loading data
          </p>

          <button
            className="btn"
            onClick={fetchSongs}
          >
            Reload
          </button>
        </>
      ) : (
        <ul>
          {songs.map((song) => (
            <li key={song.id}>
              {song.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TrendingSongs;