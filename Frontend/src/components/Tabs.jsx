import React from "react";
import "./Tabs.css";

const Tabs = ({ language, setLanguage }) => {
  const langs = ["javascript", "python", "html"];

  return (
    <div className="tabs">
      {langs.map((lang) => (
        <button
          key={lang}
          className={language === lang ? "active" : ""}
          onClick={() => setLanguage(lang)}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
