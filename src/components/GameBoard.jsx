import React from "react";
import Cell from "./Cell";
import { BOARD_WIDTH, BOARD_HEIGHT } from "../utils/gameLogic";
import "./GameBoard.css";

const GameBoard = ({ board, activePiece, piecePosition, showGhost = true }) => {
  // Create display board with active piece
  const displayBoard = board.map((row) => [...row]);

  if (activePiece && piecePosition) {
    const { x, y } = piecePosition;
    const shape = activePiece.shape;

    // Add active piece to display board
    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (shape[row][col]) {
          const boardX = x + col;
          const boardY = y + row;

          if (
            boardY >= 0 &&
            boardY < BOARD_HEIGHT &&
            boardX >= 0 &&
            boardX < BOARD_WIDTH
          ) {
            displayBoard[boardY][boardX] = activePiece.color;
          }
        }
      }
    }
  }

  return (
    <div className="game-board">
      <div className="board-grid">
        {displayBoard.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Cell key={`${rowIndex}-${colIndex}`} value={cell} />
          ))
        )}
      </div>
    </div>
  );
};

export default GameBoard;
