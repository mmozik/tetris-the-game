// Tetromino shapes and their rotation states
export const TETROMINOES = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    color: "#00f5ff",
  },
  O: {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: "#ffff00",
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#a000f0",
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    color: "#00f000",
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    color: "#f00000",
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#0000f0",
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#ff7f00",
  },
};

// Generate all rotation states for each tetromino
export const getRotatedShape = (shape) => {
  const rotated = [];
  const size = shape.length;

  for (let i = 0; i < size; i++) {
    rotated[i] = [];
    for (let j = 0; j < size; j++) {
      rotated[i][j] = shape[size - 1 - j][i];
    }
  }

  return rotated;
};

// Get all rotation states for a tetromino
export const getAllRotations = (tetromino) => {
  const rotations = [tetromino.shape];
  let current = tetromino.shape;

  for (let i = 0; i < 3; i++) {
    current = getRotatedShape(current);
    rotations.push(current.map((row) => [...row]));
  }

  return rotations;
};

// Tetromino bag for even distribution
export class TetrominoBag {
  constructor() {
    this.bag = [];
    this.refillBag();
  }

  refillBag() {
    const pieces = Object.keys(TETROMINOES);
    this.bag = [...pieces].sort(() => Math.random() - 0.5);
  }

  getNext() {
    if (this.bag.length === 0) {
      this.refillBag();
    }
    return this.bag.pop();
  }
}
