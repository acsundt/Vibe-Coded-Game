import Cell from './Cell.jsx';
import { COLS, ROWS } from '../game/constants.js';

export default function Board({ board, winningCells, onColumnClick }) {
  const winning = new Set(winningCells.map(([col, row]) => `${col}-${row}`));
  const cells = [];
  // Draw the top row first, so row 0 ends up at the bottom.
  for (let row = ROWS - 1; row >= 0; row--) {
    for (let col = 0; col < COLS; col++) {
      cells.push(
        <Cell
          key={`${col}-${row}`}
          col={col}
          row={row}
          disc={board[col][row]}
          isWinning={winning.has(`${col}-${row}`)}
          onClick={onColumnClick}
        />
      );
    }
  }
  return <div className={winning.size ? 'board won' : 'board'}>{cells}</div>;
}