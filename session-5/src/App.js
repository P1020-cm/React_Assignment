import "./App.css";
import LikeButton from "./LikeButton";
import SearchBar from "./SearchBar";
import LoginForm from "./LoginForm";
import PlaylistAdder from "./PlaylistAdder";

function App() {
  return (
    <div className="container">
      <h1>🎯 Session 5 - Event Handling</h1>

      <LikeButton />

      <SearchBar />

      <LoginForm />

      <PlaylistAdder />
    </div>
  );
}

export default App;