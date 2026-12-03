import { PLAYER_NAMES } from '../game/constants.js';

export default function Status({ player, winner, isDraw }) {
  let text = `${PLAYER_NAMES[player]}'s turn`;
  if (winner) text = `${PLAYER_NAMES[winner]} wins!`;
  if (isDraw) text = "It's a draw.";

  return <h2 className={`status ${isDraw ? 'draw' : winner ?? player}`} aria-live="polite">{text}</h2>;
}
