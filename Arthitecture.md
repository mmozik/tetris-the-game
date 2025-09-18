# Product Requirements Document (PRD) – Tetris Game (React SPA)

## 1. Overview

- **Objective**: Create a classic Tetris game as a Single Page Application (SPA).
- **Technology Stack**:
  - React (functional components + hooks).
  - JavaScript (ES6+).
  - HTML5 & CSS3.
- **Target Platform**: Modern web browsers (desktop first, responsive for mobile).
- **Scope**: Core Tetris gameplay, minimal UI, no backend required.

---

## 2. Functional Requirements

### 2.1 Playfield

- Grid dimensions: 10 columns × 20 rows.
- Data structure: 2D array managed via React state (`useState` or `useReducer`).

### 2.2 Tetrominoes

- Support 7 standard shapes: I, O, T, S, Z, J, L.
- Shapes defined as matrices/arrays of coordinates.
- Random generation via "bag" system to ensure even distribution.
- Rotation states predefined for each shape.

### 2.3 Controls (Keyboard)

- **Left Arrow**: Move left.
- **Right Arrow**: Move right.
- **Up Arrow**: Rotate clockwise.
- **Down Arrow**: Soft drop.
- **Space**: Hard drop.
- **P**: Pause/resume.

### 2.4 Collision Handling

- Prevent moves beyond boundaries or into filled cells.
- Detect landing conditions (touch ground or other blocks).
- Piece locks into board state when landed.

### 2.5 Line Clearing

- Detect full horizontal rows.
- Remove cleared lines and shift above rows downward.
- Apply score based on number of lines cleared at once:
  - 1 line = 100 points
  - 2 lines = 300 points
  - 3 lines = 500 points
  - 4 lines = 800 points (Tetris)

### 2.6 Game Loop

- Use `setInterval` or `requestAnimationFrame` for timed descent.
- Level progression: increase descent speed after fixed number of cleared lines.
- Game Over when a new piece cannot spawn.

---

## 3. Non-Functional Requirements

- **Performance**: Smooth rendering (target ~60 FPS).
- **Compatibility**: Chrome, Firefox, Edge, Safari (latest versions).
- **Responsiveness**: Adjust layout for mobile devices.
- **Maintainability**: Modular components, clear separation of concerns.

---

## 4. React Component Structure

- `<App />`: Root container, manages game state.
- `<GameBoard />`: Renders 10×20 grid.
- `<Cell />`: Represents one grid square with color.
- `<NextPiece />`: Shows upcoming tetromino.
- `<ScoreBoard />`: Displays current score and level.
- `<Controls />`: Optional on-screen controls for mobile.

---

## 5. State Management

- **State tracked with React hooks**:
  - `board`: 2D array of cells.
  - `activePiece`: current tetromino + position + rotation.
  - `nextPiece`: upcoming tetromino.
  - `score` and `level`.
  - `status`: running, paused, game over.

---

## 6. Rendering & Styling

- CSS Grid for the playfield layout.
- Distinct colors for each tetromino shape.
- Responsive design: board scales with viewport.
- Lightweight visuals (no heavy assets).

---

## 7. Stretch Goals (Optional Features)

- High score persistence via `localStorage`.
- Hold piece functionality.
- Sound effects with HTML5 Audio API.
- Theming options (light/dark).
- Touch controls for mobile.

---

## 8. Out of Scope

- Multiplayer functionality.
- Server-side components or databases.
- Advanced animations beyond core gameplay.
