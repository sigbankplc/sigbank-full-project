import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { dark, toggle } = useContext(ThemeContext);

  return (
    <button onClick={toggle} style={{
      padding: "10px",
      marginLeft: "20px",
      borderRadius: "6px",
      cursor: "pointer"
    }}>
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
