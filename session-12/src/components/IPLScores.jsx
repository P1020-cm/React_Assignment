import { useEffect, useState } from "react";

function IPLScores() {
  const [scores, setScores] =
    useState([]);

  const [error, setError] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchScores =
      async () => {
        try {
          const response =
            await fetch(
              "https://jsonplaceholder.typicode.com/users"
            );

          if (
            response.status !==
            200
          ) {
            throw new Error(
              "Invalid Response"
            );
          }

          const data =
            await response.json();

          setScores(data);
        } catch (error) {
          console.error(error);

          setError(true);
        } finally {
          setLoading(false);
        }
      };

    fetchScores();
  }, []);

  return (
    <div className="card">
      <h2>
        🏏 IPL Live Scores
      </h2>

      {loading && (
        <p>Loading...</p>
      )}

      {error && (
        <p className="error">
          Error loading scores
        </p>
      )}

      {!loading &&
        !error && (
          <ul>
            {scores
              .slice(0, 5)
              .map((team) => (
                <li
                  key={
                    team.id
                  }
                >
                  {
                    team.name
                  }{" "}
                  -{" "}
                  {Math.floor(
                    Math.random() *
                      200
                  )}
                  /
                  {Math.floor(
                    Math.random() *
                      10
                  )}
                </li>
              ))}
          </ul>
        )}
    </div>
  );
}

export default IPLScores;