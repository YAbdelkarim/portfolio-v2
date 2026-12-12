import { useState } from "react";
import "./color-switcher.css";
export default function ColorSwitcher() {
  const darkModeMql = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  const [currTheme, setCurrTheme] = useState(darkModeMql && darkModeMql.matches ? "dark" : "light");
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
