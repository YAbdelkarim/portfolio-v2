import { useRef } from "react";
import "./navbar.css";
import ColorSwitcher from "./_components/color-switcher/color-switcher";

export default function NavBar() {
  const worldNumber = useRef(null);
  const toggleWorldNumber = (value: string) => {
    let worldNumberEl: HTMLSpanElement;
    if (worldNumber.current) {
      worldNumberEl = worldNumber.current as HTMLSpanElement;
      if (worldNumberEl) {
        worldNumberEl.textContent = value;
      }
    }
  };
  return (
    <nav id="navbar">
      <div className="navbar-content">
        <div className="nav-text">
          <div className="top-text">
            <div className="score">Youssef</div>
            <div className="coins"></div>
            <div className="world">World</div>
          </div>
          <div className="bottom-text">
            <div className="score"></div>
            <div className="coins">
              <img className="coin" /> ×25
            </div>
            <div className="world">
              1-<span id="world-number" ref={worldNumber}></span>
            </div>
          </div>
        </div>
        <ul>
          <li>
            <a href="#technologies" className="nav-link">
              Skills
            </a>
          </li>
          <li>
            <a href="#timeline" className="nav-link">
              Timeline
            </a>
          </li>
          <li>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </li>
          <li>
            <ColorSwitcher toggleWorldNumber={toggleWorldNumber} />
          </li>
        </ul>
      </div>
    </nav>
  );
}
