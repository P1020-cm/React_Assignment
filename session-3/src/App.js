import './App.css';
import ProductCard from './ProductCard';
import UserProfile from './UserProfile';

function App() {
  return (
    <div>
      <h1>Session 3 - Props</h1>

      <ProductCard
        productName="iPhone 16"
        price={79999}
      />

      <ProductCard
        productName="Samsung Galaxy S25"
        price={69999}
      />

      <UserProfile
        username="Paras"
        followers={250}
        profilePic="https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"
      />

      <UserProfile
        username="Guest User"
        followers="250"
      />
    </div>
  );
}

export default App;