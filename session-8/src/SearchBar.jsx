import { useEffect, useRef } from "react";

function SearchBar() {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="card">
      <h2>🔍 Search Products</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Search here..."
      />

      <button className="btn">
        Search
      </button>
    </div>
  );
}

export default SearchBar;