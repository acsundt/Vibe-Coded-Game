// Win and draw checks.
import { COLS, ROWS } from './constants.js';

// [column step, row step]
const DIRECTIONS = [
  [1, 0],  // horizontal
  [0, 1],  // vertical
  [1, 1],  // diagonal going up
  [1, -1], // diagonal going down
];

// Counts matching discs from (col, row), not including the start cell.
function countFrom(board, col, row, colStep, rowStep) {
  const player = board[col][row];
  let count = 0;
  let c = col + colStep;
  let r = row + rowStep;
  while (c >= 0 && c < COLS && r >= 0 && r < ROWS && board[c][r] === player) {
    count++;
    c += colStep;
    r += rowStep;
  }
  return count;
}

// Did the disc just placed at (col, row) make 4 or more in a row?
export function isWinningMove(board, col, row) {
  return DIRECTIONS.some(([dc, dr]) =>
    1 + countFrom(board, col, row, dc, dr) + countFrom(board, col, row, -dc, -dr) >= 4
  );
}

export function isBoardFull(board) {
  return board.every((column) => !column.includes(null));
}