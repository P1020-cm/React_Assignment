import React, { useState } from 'react';

function SongVote() {
  const [votes, setVotes] = useState(0);

  const upVote = () => {
    setVotes(votes + 1);
  };

  const downVote = () => {
    if (votes > 0) {
      setVotes(votes - 1);
    }
  };

  return (
    <div>
      <h2>🎵 Calm Down</h2>

      <button onClick={upVote}>⬆️</button>

      <span style={{ margin: '0 10px' }}>
        Votes: {votes}
      </span>

      <button onClick={downVote}>⬇️</button>
    </div>
  );
}

export default SongVote;