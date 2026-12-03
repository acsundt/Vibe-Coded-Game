// Win and draw checks.
import { COLS, ROWS } from './constants.js';

// [column step, row step]
const DIRECTIONS = [
  [1, 0],  // horizontal
  [0, 1],  // vertical
  [1, 1],  // diagonal going up
  [1, -1], // diagonal going down
];

// Matching discs in one direction from (col, row), not including the start cell.
function cellsFrom(board, col, row, colStep, rowStep) {
  const player = board[col][row];
  const cells = [];
  let c = col + colStep;
  let r = row + rowStep;
  while (c >= 0 && c < COLS && r >= 0 && r < ROWS && board[c][r] === player) {
    cells.push([c, r]);
    c += colStep;
    r += rowStep;
  }
  return cells;
}

// Every disc in every line of 4 or more made by the disc just placed at (col, row).
// Returns [col, row] pairs, or an empty list if the move did not win.
export function findWinningCells(board, col, row) {
  const winning = DIRECTIONS.flatMap(([dc, dr]) => {
    const line = [...cellsFrom(board, col, row, dc, dr), ...cellsFrom(board, col, row, -dc, -dr)];
    return line.length >= 3 ? line : []; // 3 others + the new disc = 4
  });
  return winning.length ? [[col, row], ...winning] : [];
}

export function isBoardFull(board) {
  return board.every((column) => !column.includes(null));
}