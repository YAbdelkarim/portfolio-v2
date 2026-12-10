import { useState } from "react";
import "./color-switcher.css";
export default function ColorSwitcher() {
  const [currTheme, setCurrTheme] = useState("dark");
  const handleClick = () => {
    document.documentElement.style.colorScheme = currTheme === "dark" ? "light" : "dark";
    setCurrTheme(currTheme === "dark" ? "light" : "dark");
  };
  return (
    <button type="button">
      <img
        src={`./images/${currTheme == "dark" ? "sun" : "moon"}.png`}
        aria-hidden
        onClick={handleClick}
      />
    </button>
  );
}
