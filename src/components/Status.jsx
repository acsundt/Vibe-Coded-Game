import { PLAYER_NAMES } from '../game/constants.js';

export default function Status({ player }) {
  return <h2 aria-live="polite">{PLAYER_NAMES[player]}'s turn</h2>;
}
