import React from 'react';
import PropTypes from 'prop-types';

function ProductCard({ productName, price }) {
  return (
    <div
      style={{
        border: '1px solid black',
        padding: '15px',
        margin: '10px',
        width: '250px',
      }}
    >
      <h2>{productName}</h2>
      <p>Price: ₹{price}</p>
    </div>
  );
}

ProductCard.propTypes = {
  productName: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

export default ProductCard;