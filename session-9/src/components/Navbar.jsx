import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "active-link" : ""
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/deals"
        className={({ isActive }) =>
          isActive ? "active-link" : ""
        }
      >
        Deals
      </NavLink>

      <NavLink
        to="/cart"
        className={({ isActive }) =>
          isActive ? "active-link" : ""
        }
      >
        Cart
      </NavLink>
    </nav>
  );
}

export default Navbar;