import { useEffect, useState } from "react";
import axios from "axios";

function RestaurantSearch() {
  const [restaurants, setRestaurants] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    axios
      .get(
        "https://jsonplaceholder.typicode.com/users"
      )
      .then((response) => {
        setRestaurants(
          response.data
        );
      });
  }, []);

  const filtered =
    restaurants.filter((restaurant) =>
      restaurant.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="card">
      <h2>🍽 Restaurant Search</h2>

      <input
        type="text"
        placeholder="Search Restaurant"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <ul>
        {filtered.map(
          (restaurant) => (
            <li
              key={
                restaurant.id
              }
            >
              {
                restaurant.name
              }
            </li>
          )
        )}
      </ul>
    </div>
  );
}

export default RestaurantSearch;