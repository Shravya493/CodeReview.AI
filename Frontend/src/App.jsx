import { useState, useEffect } from "react";
import axios from "axios";
import prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "highlight.js/styles/github-dark.css";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";

import Header from "./components/Header";
import Tabs from "./components/Tabs";
import FileControls from "./components/FileControls";
import EditorPanel from "./components/EditorPanel";
import ReviewPanel from "./components/ReviewPanel";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState("javascript");
  const [activeTab, setActiveTab] = useState("editor");

  const [code, setCode] = useState({
    javascript: `function sum() {\n  return 1 + 1;\n}`,
    python: `def sum():\n    return 1 + 1`,
    html: `<p>Hello World</p>`
  });

  const [review, setReview] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    prism.highlightAll();
  }, [language, code, review]);

  useEffect(() => {
    const stored = localStorage.getItem("reviewHistory");
    if (stored) setHistory(JSON.parse(stored));
  }, []);

  const reviewCode = async () => {
    try {
      const response = await axios.post("http://localhost:3000/ai/get-review", {
        code: code[language],
      });
      setReview(response.data);
      saveToHistory(code[language], response.data, language);
    } catch (error) {
      console.error("Error fetching code review:", error);
    }
  };

  const saveToFile = () => {
    const element = document.createElement("a");
    const file = new Blob([review], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${language}-review.txt`;
    document.body.appendChild(element);
    element.click();
  };

  const saveToHistory = (code, review, lang) => {
    const entry = {
      id: Date.now(),
      code,
      review,
      language: lang,
      timestamp: new Date().toLocaleString(),
    };
    const updated = [entry, ...history].slice(0, 10);
    setHistory(updated);
    localStorage.setItem("reviewHistory", JSON.stringify(updated));
  };

  const updateCode = (newCode) => {
    setCode((prev) => ({ ...prev, [language]: newCode }));
  };

  const loadHistoryItem = (item) => {
    setLanguage(item.language);
    setCode((prev) => ({ ...prev, [item.language]: item.code }));
    setReview(item.review);
    setActiveTab("editor");
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
      
      <div className="tab-buttons">
        <button onClick={() => setActiveTab("editor")} className={activeTab === "editor" ? "active" : ""}>
          Editor
        </button>
        <button onClick={() => setActiveTab("history")} className={activeTab === "history" ? "active" : ""}>
          History
        </button>
      </div>

      {activeTab === "editor" && (
        <>
          <Tabs language={language} setLanguage={setLanguage} />
          <FileControls reviewCode={reviewCode} saveToFile={saveToFile} />
          <main>
            <EditorPanel language={language} code={code[language]} setCode={updateCode} />
            <ReviewPanel review={review} />
          </main>
        </>
      )}

      {activeTab === "history" && (
        <div className="history-panel">
          <h2>Review History</h2>
          {history.length === 0 ? (
            <p>No previous reviews</p>
          ) : (
            <ul className="history-list">
              {history.map((item) => (
                <li key={item.id} onClick={() => loadHistoryItem(item)}>
                  <div className="history-meta">
                    <strong>{item.language.toUpperCase()}</strong>
                    <small>{item.timestamp}</small>
                  </div>
                  <pre>{item.code.slice(0, 80)}...</pre>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <footer>
        <p>&copy; 2025 CodeReview.AI</p>
      </footer>
    </div>
  );
}

export default App;
