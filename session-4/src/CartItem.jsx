import React, { useState } from 'react';

function CartItem() {
  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div>
      <h2>iPhone 16</h2>

      <button onClick={decrease}>-</button>

      <span style={{ margin: '0 10px' }}>
        {quantity}
      </span>

      <button onClick={increase}>+</button>
    </div>
  );
}

export default CartItem;