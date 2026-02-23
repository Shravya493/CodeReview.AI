import React from "react";
import "./Header.css";

const Header = ({ darkMode, toggleDarkMode }) => {
  return (
    <header className="header">
      <div className="logo">
       
        <h2>CodeReview.AI</h2>
      </div>
      <button className="toggle-btn" onClick={toggleDarkMode}>
        {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>
    </header>
  );
};

export default Header;
