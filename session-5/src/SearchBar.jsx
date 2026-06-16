import { useState } from "react";

function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <div className="card">
      <h2>🛒 Flipkart Search</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>
        <strong>Searching:</strong>{" "}
        {search || "Nothing typed yet"}
      </p>
    </div>
  );
}

export default SearchBar;