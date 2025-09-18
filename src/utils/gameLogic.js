import { TETROMINOES, getAllRotations } from "../constants/tetrominoes";

// Game constants
export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

// Create empty board
export const createEmptyBoard = () => {
  return Array(BOARD_HEIGHT)
    .fill()
    .map(() => Array(BOARD_WIDTH).fill(0));
};

// Check if position is valid
export const isValidPosition = (board, piece, x, y) => {
  const shape = piece.shape;

  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const newX = x + col;
        const newY = y + row;

        // Check boundaries
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
          return false;
        }

        // Check collision with existing blocks
        if (newY >= 0 && board[newY][newX]) {
          return false;
        }
      }
    }
  }

  return true;
};

// Place piece on board
export const placePiece = (board, piece, x, y) => {
  const newBoard = board.map((row) => [...row]);
  const shape = piece.shape;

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
          newBoard[boardY][boardX] = piece.color;
        }
      }
    }
  }

  return newBoard;
};

// Check for completed lines
export const getCompletedLines = (board) => {
  const completedLines = [];

  for (let row = 0; row < BOARD_HEIGHT; row++) {
    if (board[row].every((cell) => cell !== 0)) {
      completedLines.push(row);
    }
  }

  return completedLines;
};

// Remove completed lines and shift down
export const clearLines = (board, completedLines) => {
  let newBoard = board.map((row) => [...row]);

  // Remove completed lines
  completedLines.forEach((lineIndex) => {
    newBoard.splice(lineIndex, 1);
  });

  // Add empty lines at the top
  const emptyLines = Array(completedLines.length)
    .fill()
    .map(() => Array(BOARD_WIDTH).fill(0));
  newBoard = [...emptyLines, ...newBoard];

  return newBoard;
};

// Calculate score based on lines cleared
export const calculateScore = (linesCleared) => {
  const scores = {
    1: 100,
    2: 300,
    3: 500,
    4: 800,
  };

  return scores[linesCleared] || 0;
};

// Calculate level based on score
export const calculateLevel = (score) => {
  return Math.floor(score / 1000) + 1;
};

// Calculate drop speed based on level
export const getDropSpeed = (level) => {
  return Math.max(50, 1000 - (level - 1) * 50);
};

// Check if game is over
export const isGameOver = (board) => {
  return board[0].some((cell) => cell !== 0);
};

// Get ghost piece position (where piece would land)
export const getGhostPosition = (board, piece, x, y) => {
  let ghostY = y;

  while (isValidPosition(board, piece, x, ghostY + 1)) {
    ghostY++;
  }

  return { x, y: ghostY };
};
