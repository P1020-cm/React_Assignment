import "./App.css";

import { useState } from "react";

import UserContext from "./context/UserContext";
import ThemeContext from "./context/ThemeContext";
import NotificationContext from "./context/NotificationContext";

import Navbar from "./components/Navbar";
import Parent from "./components/Parent";
import NotificationDemo from "./components/NotificationDemo";

function App() {
  const [theme, setTheme] =
    useState("light");

  const [notifications, setNotifications] =
    useState(5);

  const user = {
    username: "Paras",
    loggedIn: true,
  };

  const toggleTheme = () => {
    setTheme(
      theme === "light"
        ? "dark"
        : "light"
    );
  };

  return (
    <UserContext.Provider value={user}>
      <ThemeContext.Provider
        value={{
          theme,
          setTheme,
        }}
      >
        <NotificationContext.Provider
          value={{
            notifications,
            setNotifications,
          }}
        >
          <div
            className={`app ${theme}`}
          >
            <Navbar />

            <div className="container">
              <button
                className="theme-btn"
                onClick={toggleTheme}
              >
                Switch to{" "}
                {theme === "light"
                  ? "Dark"
                  : "Light"}{" "}
                Mode
              </button>

              <Parent />

              <NotificationDemo />
            </div>
          </div>
        </NotificationContext.Provider>
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
}

export default App;