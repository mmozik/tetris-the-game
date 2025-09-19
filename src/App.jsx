import React, { useState, useEffect, useCallback, useRef } from "react";
import GameBoard from "./components/GameBoard";
import NextPiece from "./components/NextPiece";
import ScoreBoard from "./components/ScoreBoard";
import GameOver from "./components/GameOver";
import {
  TETROMINOES,
  TetrominoBag,
  getAllRotations,
} from "./constants/tetrominoes";
import {
  createEmptyBoard,
  isValidPosition,
  placePiece,
  getCompletedLines,
  clearLines,
  calculateScore,
  calculateLevel,
  getDropSpeed,
  isGameOver,
  getGhostPosition,
} from "./utils/gameLogic";
import "./App.css";

const App = () => {
  // Game state
  const [board, setBoard] = useState(createEmptyBoard());
  const [activePiece, setActivePiece] = useState(null);
  const [piecePosition, setPiecePosition] = useState({ x: 0, y: 0 });
  const [pieceRotation, setPieceRotation] = useState(0);
  const [nextPiece, setNextPiece] = useState(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [gameStatus, setGameStatus] = useState("ready"); // 'ready', 'running', 'paused', 'gameOver'

  // Game logic refs
  const bagRef = useRef(new TetrominoBag());
  const gameLoopRef = useRef(null);
  const dropTimeoutRef = useRef(null);

  // Initialize game
  const initializeGame = useCallback(() => {
    const newBoard = createEmptyBoard();
    setBoard(newBoard);
    setScore(0);
    setLevel(1);
    setLines(0);
    setGameStatus("ready");
    bagRef.current = new TetrominoBag();
    setActivePiece(null);
    setNextPiece(null);
    setPiecePosition({ x: 0, y: 0 });
    setPieceRotation(0);
  }, []);

  // Start game
  const startGame = useCallback(() => {
    if (gameStatus !== "ready") return;

    const newBoard = createEmptyBoard();
    setBoard(newBoard);
    setGameStatus("running");
    bagRef.current = new TetrominoBag();

    // Spawn first piece
    const firstPieceType = bagRef.current.getNext();
    const firstPiece = { ...TETROMINOES[firstPieceType], type: firstPieceType };

    // Check if first piece can be placed at spawn position
    if (!isValidPosition(newBoard, firstPiece, 4, 0)) {
      setGameStatus("gameOver");
      return;
    }

    setActivePiece(firstPiece);
    setPiecePosition({ x: 4, y: 0 });
    setPieceRotation(0);

    // Set next piece
    const nextPieceType = bagRef.current.getNext();
    const nextPiece = { ...TETROMINOES[nextPieceType], type: nextPieceType };
    setNextPiece(nextPiece);
  }, [gameStatus]);

  // Spawn new piece
  const spawnNewPiece = useCallback(() => {
    if (!nextPiece) return false;

    const newPiece = nextPiece;
    const spawnX = 4;
    const spawnY = 0;

    // Check if the new piece can be placed at spawn position
    if (!isValidPosition(board, newPiece, spawnX, spawnY)) {
      return false;
    }

    const newNextPieceType = bagRef.current.getNext();
    const newNextPiece = {
      ...TETROMINOES[newNextPieceType],
      type: newNextPieceType,
    };

    setActivePiece(newPiece);
    setNextPiece(newNextPiece);
    setPiecePosition({ x: spawnX, y: spawnY });
    setPieceRotation(0);

    return true;
  }, [nextPiece, board]);

  // Move piece
  const movePiece = useCallback(
    (dx, dy) => {
      if (!activePiece || gameStatus !== "running") return;

      const newX = piecePosition.x + dx;
      const newY = piecePosition.y + dy;

      if (isValidPosition(board, activePiece, newX, newY)) {
        setPiecePosition({ x: newX, y: newY });
        return true;
      }
      return false;
    },
    [activePiece, board, piecePosition, gameStatus]
  );

  // Rotate piece
  const rotatePiece = useCallback(() => {
    if (!activePiece || gameStatus !== "running") return;

    const rotations = getAllRotations(activePiece);
    const newRotation = (pieceRotation + 1) % rotations.length;
    const rotatedPiece = { ...activePiece, shape: rotations[newRotation] };

    if (
      isValidPosition(board, rotatedPiece, piecePosition.x, piecePosition.y)
    ) {
      setActivePiece(rotatedPiece);
      setPieceRotation(newRotation);
    }
  }, [activePiece, board, piecePosition, pieceRotation, gameStatus]);

  // Hard drop
  const hardDrop = useCallback(() => {
    if (!activePiece || gameStatus !== "running") return;

    let dropY = piecePosition.y;
    while (isValidPosition(board, activePiece, piecePosition.x, dropY + 1)) {
      dropY++;
    }
    setPiecePosition({ x: piecePosition.x, y: dropY });
  }, [activePiece, board, piecePosition, gameStatus]);

  // Lock piece
  const lockPiece = useCallback(() => {
    if (!activePiece) return;

    const newBoard = placePiece(
      board,
      activePiece,
      piecePosition.x,
      piecePosition.y
    );
    setBoard(newBoard);

    // Check for completed lines
    const completedLines = getCompletedLines(newBoard);
    if (completedLines.length > 0) {
      const clearedBoard = clearLines(newBoard, completedLines);
      setBoard(clearedBoard);

      const newScore = score + calculateScore(completedLines.length);
      const newLines = lines + completedLines.length;
      const newLevel = calculateLevel(newScore);

      setScore(newScore);
      setLines(newLines);
      setLevel(newLevel);
    }

    // Spawn next piece - if it can't be placed, game is over
    if (!spawnNewPiece()) {
      setGameStatus("gameOver");
    }
  }, [activePiece, board, piecePosition, score, lines, spawnNewPiece]);

  // Game loop
  const gameLoop = useCallback(() => {
    if (gameStatus !== "running" || !activePiece) return;

    if (!movePiece(0, 1)) {
      lockPiece();
    }
  }, [gameStatus, activePiece, movePiece, lockPiece]);

  // Start game loop
  useEffect(() => {
    if (gameStatus === "running") {
      const speed = getDropSpeed(level);
      dropTimeoutRef.current = setTimeout(gameLoop, speed);
    }

    return () => {
      if (dropTimeoutRef.current) {
        clearTimeout(dropTimeoutRef.current);
      }
    };
  }, [gameStatus, gameLoop, level]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (gameStatus === "gameOver") return;

      // Handle start game with Enter key when ready
      if (gameStatus === "ready" && event.code === "Enter") {
        event.preventDefault();
        startGame();
        return;
      }

      // Only allow game controls when running
      if (gameStatus !== "running") return;

      switch (event.code) {
        case "ArrowLeft":
          event.preventDefault();
          movePiece(-1, 0);
          break;
        case "ArrowRight":
          event.preventDefault();
          movePiece(1, 0);
          break;
        case "ArrowDown":
          event.preventDefault();
          movePiece(0, 1);
          break;
        case "ArrowUp":
          event.preventDefault();
          rotatePiece();
          break;
        case "Space":
          event.preventDefault();
          hardDrop();
          break;
        case "KeyP":
          event.preventDefault();
          setGameStatus((prev) => (prev === "running" ? "paused" : "running"));
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [gameStatus, movePiece, rotatePiece, hardDrop, startGame]);

  // Initialize game on mount
  useEffect(() => {
    // Game starts in ready state, no auto-initialization
  }, []);

  // Get ghost position
  const ghostPosition =
    activePiece && gameStatus === "running"
      ? getGhostPosition(board, activePiece, piecePosition.x, piecePosition.y)
      : null;

  return (
    <div className="app">
      <div className="game-container">
        <div className="game-sidebar">
          <ScoreBoard score={score} level={level} lines={lines} />
          <NextPiece piece={nextPiece} />
        </div>

        <div className="game-main">
          <GameBoard
            board={board}
            activePiece={activePiece}
            piecePosition={piecePosition}
          />

          {gameStatus === "ready" && (
            <div className="start-overlay">
              <div className="start-message">
                <h2>Tetris</h2>
                <button className="start-button" onClick={startGame}>
                  Start Game
                </button>
                <p>Press Enter or click Start Game</p>
              </div>
            </div>
          )}

          {gameStatus === "paused" && (
            <div className="pause-overlay">
              <div className="pause-message">
                <h2>Paused</h2>
                <p>Press P to resume</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {gameStatus === "gameOver" && (
        <GameOver score={score} onRestart={initializeGame} />
      )}

      <div className="controls-info">
        <h3>Controls:</h3>
        <p>
          Enter Start | ← → Move | ↑ Rotate | ↓ Soft Drop | Space Hard Drop | P
          Pause
        </p>
      </div>
    </div>
  );
};

export default App;
