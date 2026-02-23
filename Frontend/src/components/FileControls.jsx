import React from "react";
import "./FileControls.css";

const FileControls = ({ reviewCode, saveToFile }) => {
  return (
    <div className="controls">
      <button onClick={reviewCode}>🚀 Review Code</button>
      <button onClick={saveToFile}>💾 Save Review</button>
    </div>
  );
};

export default FileControls;


