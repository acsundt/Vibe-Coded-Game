import { describe, it, expect } from 'vitest';
import { createScore, addResult } from './score.js';

describe('score', () => {
  it('adds a point to the winner only', () => {
    expect(addResult(createScore(), 'yellow')).toEqual({ red: 0, yellow: 1 });
  });

  it('does not change on a draw or an unfinished game', () => {
    expect(addResult(createScore(), null)).toEqual({ red: 0, yellow: 0 });
  });
});