import React from "react";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import "prismjs/components/prism-python";
import "prismjs/components/prism-markup";
import "./EditorPanel.css";

const EditorPanel = ({ code, setCode, language }) => {
  return (
    <div className="editor-panel">
      <Editor
        value={code}
        onValueChange={(code) => setCode(code)}
        highlight={(code) =>
          prism.highlight(code, prism.languages[language], language)
        }
        padding={10}
        style={{
          fontFamily: '"Fira code", monospace',
          fontSize: 16,
          backgroundColor: "#0c0c0c",
          color: "#fff",
          borderRadius: "5px",
          height: "calc(100vh - 300px)",
          overflow: "auto",
        }}
      />
    </div>
  );
};

export default EditorPanel;
