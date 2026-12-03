import { describe, it, expect } from 'vitest';
import { createGame, dropDisc, isColumnFull, isGameOver } from './logic.js';

const play = (moves) => moves.reduce(dropDisc, createGame());

describe('game logic', () => {
  it('starts with an empty 7 by 6 board and Red to move', () => {
    const game = createGame();
    expect(game.board).toHaveLength(7);
    game.board.forEach((column) => expect(column).toEqual(Array(6).fill(null)));
    expect(game.player).toBe('red');
  });

  it('drops discs to the lowest empty cell and alternates turns', () => {
    const game = play([3, 3]);
    expect(game.board[3].slice(0, 3)).toEqual(['red', 'yellow', null]);
    expect(game.player).toBe('red');
  });

  it('does not change the previous game', () => {
    const before = createGame();
    dropDisc(before, 0);
    expect(before).toEqual(createGame());
  });

  it('reference check: the 7th move in column 0 is illegal', () => {
    const full = play([0, 0, 0, 0, 0, 0]);
    expect(isColumnFull(full, 0)).toBe(true);
    expect(dropDisc(full, 0)).toBe(full); // same board, same player
  });
});

// Plays the moves and checks that nobody wins before the last one.
function expectRedToWinOnLastMove(moves) {
  const before = play(moves.slice(0, -1));
  expect(isGameOver(before)).toBe(false);
  expect(dropDisc(before, moves.at(-1)).winner).toBe('red');
}

// A full board with no four in a row, except the top of column 6 is left empty.
function almostDrawnGame() {
  const board = Array.from({ length: 7 }, (_, col) =>
    Array.from({ length: 6 }, (_, row) => ((Math.floor(col / 2) + row) % 2 ? 'yellow' : 'red'))
  );
  const lastColor = board[6][5];
  board[6][5] = null;
  return { board, player: lastColor, winner: null, isDraw: false, winningCells: [] };
}

describe('win and draw', () => {
  it('reference check: Red wins on move 7 along the bottom row', () => {
    expectRedToWinOnLastMove([3, 3, 4, 4, 5, 5, 6]);
  });

  it('reference check: Red wins on move 11 with a diagonal', () => {
    expectRedToWinOnLastMove([0, 1, 1, 2, 3, 2, 2, 3, 3, 6, 3]);
  });

  it('detects a vertical win', () => {
    expectRedToWinOnLastMove([0, 1, 0, 1, 0, 1, 0]);
  });

  it('detects a diagonal win in the other direction', () => {
    expectRedToWinOnLastMove([6, 5, 5, 4, 3, 4, 4, 3, 3, 0, 3]);
  });

  it('ignores moves after the game has ended', () => {
    const won = play([3, 3, 4, 4, 5, 5, 6]);
    expect(dropDisc(won, 0)).toBe(won);
  });

  it('is a draw when all 42 cells are full and nobody has won', () => {
    const game = dropDisc(almostDrawnGame(), 6);
    expect(game.isDraw).toBe(true);
    expect(game.winner).toBe(null);
  });

  it('counts a win on the 42nd disc as a win, not a draw', () => {
    const start = almostDrawnGame();
    // Give the last player three discs under the empty cell.
    for (const row of [2, 3, 4]) start.board[6][row] = start.player;
    const game = dropDisc(start, 6);
    expect(game.winner).toBe(start.player);
    expect(game.isDraw).toBe(false);
  });
});

describe('winning-line highlight', () => {
  const sorted = (cells) => cells.map(String).sort();

  it('lists the four discs of a winning line', () => {
    const game = play([3, 3, 4, 4, 5, 5, 6]);
    expect(sorted(game.winningCells)).toEqual(['3,0', '4,0', '5,0', '6,0']);
  });

  it('lists every disc when the line is longer than four', () => {
    const game = play([0, 0, 1, 1, 2, 2, 4, 4, 5, 5, 3]);
    expect(game.winningCells).toHaveLength(6);
  });

  it('lists both lines when one move makes two', () => {
    const start = createGame();
    // Dropping in column 3 completes the bottom row and a diagonal at once.
    for (const [col, row] of [[0, 0], [1, 0], [2, 0], [2, 1], [1, 2], [0, 3]]) {
      start.board[col][row] = 'red';
    }
    const game = dropDisc(start, 3);
    expect(sorted(game.winningCells)).toEqual(['0,0', '0,3', '1,0', '1,2', '2,0', '2,1', '3,0']);
  });
});