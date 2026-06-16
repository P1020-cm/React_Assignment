import { useEffect } from "react";

function TrendingSongs() {
  useEffect(() => {
    console.log("Component mounted");
  }, []);

  return (
    <div className="card">
      <h2>🎵 Trending Songs</h2>
      <p>Check browser console for mount message.</p>
    </div>
  );
}

export default TrendingSongs;