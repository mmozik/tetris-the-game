import React from "react";
import Cell from "./Cell";
import "./NextPiece.css";

const NextPiece = ({ piece }) => {
  if (!piece) return null;

  const shape = piece.shape;
  const maxSize = Math.max(shape.length, shape[0]?.length || 0);

  return (
    <div className="next-piece">
      <h3>Next</h3>
      <div
        className="next-piece-grid"
        style={{
          gridTemplateColumns: `repeat(${maxSize}, 1fr)`,
          gridTemplateRows: `repeat(${maxSize}, 1fr)`,
        }}
      >
        {Array(maxSize)
          .fill()
          .map((_, rowIndex) =>
            Array(maxSize)
              .fill()
              .map((_, colIndex) => {
                const cellValue = shape[rowIndex]?.[colIndex]
                  ? piece.color
                  : null;
                return (
                  <Cell key={`${rowIndex}-${colIndex}`} value={cellValue} />
                );
              })
          )}
      </div>
    </div>
  );
};

export default NextPiece;
