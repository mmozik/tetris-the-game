import React from "react";
import "./GameOver.css";

const GameOver = ({ score, onRestart }) => {
  return (
    <div className="game-over-overlay">
      <div className="game-over-modal">
        <h2>Game Over</h2>
        <p>Final Score: {score.toLocaleString()}</p>
        <button className="restart-button" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOver;
