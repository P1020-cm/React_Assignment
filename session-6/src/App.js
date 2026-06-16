import "./App.css";
import Playlist from "./Playlist";
import OrderStatus from "./OrderStatus";
import FollowerList from "./FollowerList";
import CartSummary from "./CartSummary";

function App() {
  const songs = [
    { title: "Calm Down", artist: "Rema" },
    { title: "Blinding Lights", artist: "The Weeknd" },
    { title: "Perfect", artist: "Ed Sheeran" },
  ];

  const followers = ["paras_01", "john_doe", "react_dev"];

  const cartItems = [
    { name: "iPhone 16", price: 79999 },
    { name: "AirPods Pro", price: 24999 },
    { name: "Apple Watch", price: 39999 },
  ];

  return (
    <div className="container">
      <h1>📋 Session 6 - Lists & Conditional Rendering</h1>

      <Playlist songs={songs} />

      <OrderStatus isDelivered={true} />

      <FollowerList followers={followers} />

      <CartSummary cartItems={cartItems} />
    </div>
  );
}

export default App;