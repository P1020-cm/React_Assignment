import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

function GrandChild() {
  const { theme } =
    useContext(ThemeContext);

  return (
    <div className="grandchild">
      <h4>
        Deep Child Theme: {theme}
      </h4>
    </div>
  );
}

export default GrandChild;