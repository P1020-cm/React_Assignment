import { useRef, useState } from "react";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const userRef = useRef();

  const handleLogin = () => {
    alert(`Welcome ${username}`);

    setUsername("");
    setPassword("");

    userRef.current.focus();
  };

  return (
    <div className="card">
      <h2>🔐 Login Form</h2>

      <input
        ref={userRef}
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button
        className="btn"
        onClick={handleLogin}
      >
        Login
      </button>
    </div>
  );
}

export default LoginForm;