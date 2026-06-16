function CartSummary({ cartItems }) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="card">
      <h2>🛒 Cart Summary</h2>

      {cartItems.length > 0 ? (
        <>
          {cartItems.map((item, index) => (
            <div className="cart-item" key={index}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          {cartItems.length >= 3 && (
            <button className="checkout-btn">
              Checkout Now
            </button>
          )}
        </>
      ) : (
        <p>Cart is empty</p>
      )}
    </div>
  );
}

export default CartSummary;