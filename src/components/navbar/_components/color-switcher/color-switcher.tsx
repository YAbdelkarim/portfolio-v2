import { useEffect, useState } from "react";
import "./color-switcher.css";
export default function ColorSwitcher({ toggleWorldNumber }: { toggleWorldNumber: Function }) {
  const darkModeMql = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  const darkModeMatch = darkModeMql && darkModeMql.matches ? "dark" : "light";
  const [currTheme, setCurrTheme] = useState(darkModeMatch);
  useEffect(() => {
    toggleWorldNumber(currTheme === "light" ? "1" : "2");
  }, [currTheme, toggleWorldNumber]);
  toggleWorldNumber(currTheme === "light" ? "1" : "2");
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
