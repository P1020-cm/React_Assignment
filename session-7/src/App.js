import "./App.css";
import TrendingSongs from "./TrendingSongs";
import IPLScoreFetcher from "./IPLScoreFetcher";
import MovieSuggestions from "./MovieSuggestions";

function App() {
  return (
    <div className="container">
      <h1>⚡ Session 7 - useEffect Hook</h1>

      <TrendingSongs />

      <IPLScoreFetcher />

      <MovieSuggestions />
    </div>
  );
}

export default App;