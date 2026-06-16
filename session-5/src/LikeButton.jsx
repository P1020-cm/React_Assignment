import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <div className="card">
      <h2>❤️ Instagram Likes</h2>

      <p className="count">{likes}</p>

      <button
        className="btn"
        onClick={() => setLikes(likes + 1)}
      >
        Like Post
      </button>
    </div>
  );
}

export default LikeButton;