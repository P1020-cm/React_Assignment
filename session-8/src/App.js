import "./App.css";
import SearchBar from "./SearchBar";
import LoginForm from "./LoginForm";
import AddToPlaylist from "./AddToPlaylist";
import FeedbackForm from "./FeedbackForm";

function App() {
  return (
    <div className="container">
      <h1>🎯 Session 8 - useRef & Controlled Forms</h1>

      <SearchBar />
      <LoginForm />
      <AddToPlaylist />
      <FeedbackForm />
    </div>
  );
}

export default App;