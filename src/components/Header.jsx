import { FiSearch } from "react-icons/fi";
import { profile } from "../data.js";

function Header({ onFind }) {
  return (
    <header className="header">
      <a href="#home" className="brand">
        Mayank Sharma
      </a>
      <nav aria-label="Main">
        <a href="#work">Cases</a>
        <a href="#skills">Skills</a>
        <a href={profile.resume} target="_blank" rel="noreferrer">
          Résumé
        </a>
        <a href="#contact">Contact</a>
      </nav>
      <button type="button" className="find" onClick={onFind} aria-haspopup="dialog" aria-label="Find">
        <FiSearch aria-hidden="true" />
        <span>Find</span>
      </button>
    </header>
  );
}

export default Header;
