// Game rules only: no React and no page code in this file.
import { COLS, ROWS, RED, YELLOW } from './constants.js';

// board[col][row]; col 0 is leftmost, row 0 is the BOTTOM
export function createGame() {
  return {
    board: Array.from({ length: COLS }, () => Array(ROWS).fill(null)),
    player: RED, // Red moves first
  };
}

export function isColumnFull(game, col) {
  return !game.board[col].includes(null);
}

// Returns a NEW game with the disc dropped (React needs a new object to redraw).
// An illegal move returns the same game, so the same player chooses again.
export function dropDisc(game, col) {
  if (isColumnFull(game, col)) return game;

  const row = game.board[col].indexOf(null);
  const board = game.board.map((column) => [...column]);
  board[col][row] = game.player;

  return { board, player: game.player === RED ? YELLOW : RED };
}
