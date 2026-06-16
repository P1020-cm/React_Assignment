import './App.css';
import LikeButton from './LikeButton';
import CartItem from './CartItem';
import SongVote from './SongVote';
import RatingSelector from './RatingSelector';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Session 4 - useState Hook</h1>

      <LikeButton />

      <hr />

      <CartItem />

      <hr />

      <SongVote />

      <hr />

      <RatingSelector />
    </div>
  );
}

export default App;