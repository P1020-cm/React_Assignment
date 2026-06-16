import React, { useState } from 'react';

function RatingSelector() {
  const [rating, setRating] = useState(0);

  return (
    <div>
      <h2>Zomato Rating</h2>

      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => setRating(star)}
          style={{
            fontSize: '35px',
            cursor: 'pointer',
            color: star <= rating ? 'gold' : 'gray',
          }}
        >
          ★
        </span>
      ))}

      <p>Selected Rating: {rating}</p>
    </div>
  );
}

export default RatingSelector;