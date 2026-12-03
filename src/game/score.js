import { RED, YELLOW } from './constants.js';

export function createScore() {
  return { [RED]: 0, [YELLOW]: 0 };
}

// A draw has no winner, so neither color gets a point.
export function addResult(score, winner) {
  return winner ? { ...score, [winner]: score[winner] + 1 } : score;
}