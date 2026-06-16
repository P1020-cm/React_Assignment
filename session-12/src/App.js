import "./App.css";

import TrendingSongs from "./components/TrendingSongs";
import IPLScores from "./components/IPLScores";

function App() {
  return (
    <div className="container">
      <h1>⚠️ Session 12 - Error Handling</h1>

      <TrendingSongs />

      <IPLScores />
    </div>
  );
}

export default App;