import "./App.css";

import MovieList from "./components/MovieList";
import AddPlaylist from "./components/AddPlaylist";
import RestaurantSearch from "./components/RestaurantSearch";
import AddComment from "./components/AddComment";

function App() {
  return (
    <div className="container">
      <h1>🎬 Session 11 - Axios & API Integration</h1>

      <MovieList />

      <AddPlaylist />

      <RestaurantSearch />

      <AddComment />
    </div>
  );
}

export default App;