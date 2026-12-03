// Game rules only: no React and no page code in this file.
import { COLS, ROWS, RED, YELLOW } from './constants.js';
import { findWinningCells, isBoardFull } from './winner.js';

// board[col][row]; col 0 is leftmost, row 0 is the BOTTOM
export function createGame() {
  return {
    board: Array.from({ length: COLS }, () => Array(ROWS).fill(null)),
    player: RED, // Red moves first
    winner: null, // RED or YELLOW once someone wins
    isDraw: false,
    winningCells: [], // [col, row] pairs to highlight
  };
}

export function isColumnFull(game, col) {
  return !game.board[col].includes(null);
}

export function isGameOver(game) {
  return game.winner !== null || game.isDraw;
}

// Returns a NEW game with the disc dropped (React needs a new object to redraw).
// An illegal move returns the same game, so the same player chooses again.
export function dropDisc(game, col) {
  if (isGameOver(game) || isColumnFull(game, col)) return game;

  const row = game.board[col].indexOf(null);
  const board = game.board.map((column) => [...column]);
  board[col][row] = game.player;

  // Check for a win first: the 42nd disc can win, and that is not a draw.
  const winningCells = findWinningCells(board, col, row);
  const winner = winningCells.length ? game.player : null;

  return {
    board,
    player: game.player === RED ? YELLOW : RED,
    winner,
    winningCells,
    isDraw: winner === null && isBoardFull(board),
  };
}