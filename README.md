# Tetris Game

A classic Tetris game built with React, following the specifications in `Arthitecture.md`.

## Features

- **Classic Tetris Gameplay**: 10×20 grid with 7 standard tetromino shapes
- **Smooth Controls**: Keyboard controls for movement, rotation, and dropping
- **Scoring System**: Points for line clears with level progression
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, colorful interface with smooth animations

## Controls

- **← →**: Move piece left/right
- **↑**: Rotate piece clockwise
- **↓**: Soft drop (faster fall)
- **Space**: Hard drop (instant drop to bottom)
- **P**: Pause/resume game

## Scoring

- 1 line = 100 points
- 2 lines = 300 points
- 3 lines = 500 points
- 4 lines = 800 points (Tetris!)

## Installation & Running

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:8080](http://localhost:8080) to view it in the browser.

## Game Components

- **GameBoard**: 10×20 grid where pieces fall and lock
- **NextPiece**: Shows the upcoming tetromino
- **ScoreBoard**: Displays current score, level, and lines cleared
- **GameOver**: Modal shown when game ends with restart option

## Technical Implementation

- **React Hooks**: Uses `useState`, `useEffect`, and `useCallback` for state management
- **Game Loop**: Implements timed piece dropping with level-based speed increases
- **Collision Detection**: Prevents invalid moves and detects piece landing
- **Line Clearing**: Automatically removes completed rows and shifts pieces down
- **Responsive Design**: CSS Grid and Flexbox for adaptive layouts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Edge (latest)
- Safari (latest)

## Mobile Support

The game is responsive and works on mobile devices with touch controls.
