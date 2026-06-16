import { useState } from "react";
import axios from "axios";

function AddPlaylist() {
  const [name, setName] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          name,
          description,
        }
      );

      setSuccess(
        "Playlist Added Successfully ✅"
      );

      setName("");
      setDescription("");
    } catch {
      setSuccess(
        "Something went wrong ❌"
      );
    }
  };

  return (
    <div className="card">
      <h2>🎵 Add Playlist</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Playlist Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
        />

        <button className="btn">
          Create Playlist
        </button>
      </form>

      {success && (
        <p className="success">
          {success}
        </p>
      )}
    </div>
  );
}

export default AddPlaylist;