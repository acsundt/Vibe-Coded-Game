import { useEffect, useRef, useState } from 'react';
import Board from './components/Board.jsx';
import Scoreboard from './components/Scoreboard.jsx';
import Status from './components/Status.jsx';
import { createGame, dropDisc, isColumnFull, isGameOver } from './game/logic.js';
import { createScore, addResult } from './game/score.js';
import { PLAYER_NAMES } from './game/constants.js';

export default function App() {
  const [game, setGame] = useState(createGame);
  const [score, setScore] = useState(createScore);
  const [message, setMessage] = useState('');
  const [exitingDiscs, setExitingDiscs] = useState([]);
  const boardRef = useRef(null);

  // Also clean up if the browser interrupts an animation before animationend.
  useEffect(() => {
    if (!exitingDiscs.length) return;
    const timeout = setTimeout(() => setExitingDiscs([]), 1100);
    return () => clearTimeout(timeout);
  }, [exitingDiscs]);

  function handleColumnClick(col) {
    if (isGameOver(game) || exitingDiscs.length) return;

    if (isColumnFull(game, col)) {
      setMessage(`Column ${col} is full. ${PLAYER_NAMES[game.player]}, choose another column.`);
      return;
    }
    setMessage('');
    const next = dropDisc(game, col);
    setGame(next);
    setScore(addResult(score, next.winner));
  }

  // New board, Red moves first again. The score is kept.
  function handlePlayAgain() {
    const discs = [...boardRef.current.querySelectorAll('.board-cells .disc')].map((disc) => {
      const { left, top, width, height } = disc.getBoundingClientRect();
      return {
        color: disc.classList.contains('yellow') ? 'yellow' : 'red',
        left, top, width, height,
        distance: window.innerHeight + Math.max(0, -top) + height,
      };
    });
    setExitingDiscs(discs);
    setGame(createGame());
    setMessage('');
  }

  return (
    <main>
      <h1>Connect <span>Four</span></h1>
      <Scoreboard score={score} activePlayer={isGameOver(game) ? null : game.player} />
      <Status player={game.player} winner={game.winner} isDraw={game.isDraw} />
      <Board ref={boardRef} board={game.board} winningCells={game.winningCells}
        activePlayer={isGameOver(game) || exitingDiscs.length ? null : game.player}
        onColumnClick={handleColumnClick} exitingDiscs={exitingDiscs}
        onExitComplete={() => setExitingDiscs([])} />
      <p className="message" aria-live="polite">{message}</p>
      {isGameOver(game) && (
        <button className="play-again" onClick={handlePlayAgain}>Play again</button>
      )}
    </main>
  );
}
