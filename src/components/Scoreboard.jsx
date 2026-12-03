import { RED, YELLOW, PLAYER_NAMES } from '../game/constants.js';

export default function Scoreboard({ score, activePlayer }) {
  return (
    <div className="scoreboard">
      {[RED, YELLOW].map((color) => (
        <div
          key={color}
          className={`score ${color}${color === activePlayer ? ' active' : ''}`}
          aria-label={`${PLAYER_NAMES[color]} score: ${score[color]}`}
        >
          <span className="dot" />
          <span>{PLAYER_NAMES[color]}</span>
          <strong>{score[color]}</strong>
        </div>
      ))}
    </div>
  );
}