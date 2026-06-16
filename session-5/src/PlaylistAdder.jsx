import { useState } from "react";

function PlaylistAdder() {
  const [song, setSong] = useState("");
  const [artist, setArtist] = useState("");

  const [playlist, setPlaylist] = useState([
    {
      song: "Calm Down",
      artist: "Rema",
    },
  ]);

  const addSong = (e) => {
    e.preventDefault();

    if (!song || !artist) return;

    setPlaylist([
      ...playlist,
      {
        song,
        artist,
      },
    ]);

    setSong("");
    setArtist("");
  };

  return (
    <div className="card">
      <h2>🎵 Spotify Playlist</h2>

      <form onSubmit={addSong}>
        <input
          type="text"
          placeholder="Song Name"
          value={song}
          onChange={(e) =>
            setSong(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Artist Name"
          value={artist}
          onChange={(e) =>
            setArtist(e.target.value)
          }
        />

        <button className="btn">
          Add Song
        </button>
      </form>

      <div className="playlist">
        {playlist.map((item, index) => (
          <div
            className="song-card"
            key={index}
          >
            <h4>{item.song}</h4>
            <p>{item.artist}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlaylistAdder;