import React from "react";
import "./ReviewPanel.css";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";

const ReviewPanel = ({ review }) => {
  return (
    <div className="review-panel">
      <h3>AI Review</h3>
      <div className="review-content">
        <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
      </div>
    </div>
  );
};

export default ReviewPanel;
