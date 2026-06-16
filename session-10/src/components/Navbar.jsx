import { useContext } from "react";
import UserContext from "../context/UserContext";

function Navbar() {
  const user = useContext(UserContext);

  return (
    <nav className="navbar">
      <h2>React Context API</h2>

      <div>
        👤 {user.username}
      </div>
    </nav>
  );
}

export default Navbar;