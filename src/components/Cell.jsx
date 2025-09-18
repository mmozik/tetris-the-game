import React from "react";
import "./Cell.css";

const Cell = ({ value, isGhost = false }) => {
  const cellStyle = {
    backgroundColor: value || "transparent",
    border: value
      ? "1px solid rgba(255, 255, 255, 0.3)"
      : "1px solid rgba(0, 0, 0, 0.1)",
    opacity: isGhost ? 0.3 : 1,
  };

  return <div className="cell" style={cellStyle} />;
};

export default Cell;
