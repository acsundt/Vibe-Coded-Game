import { describe, it, expect } from 'vitest';
import { createGame, dropDisc, isColumnFull } from './logic.js';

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
