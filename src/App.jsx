import { useState } from 'react';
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

  function handleColumnClick(col) {
    if (isGameOver(game)) return;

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
    setGame(createGame());
    setMessage('');
  }

  return (
    <main>
      <h1>Connect Four</h1>
      <Scoreboard score={score} activePlayer={isGameOver(game) ? null : game.player} />
      <Status player={game.player} winner={game.winner} isDraw={game.isDraw} />
      <Board board={game.board} winningCells={game.winningCells} onColumnClick={handleColumnClick} />
      <p className="message" aria-live="polite">{message}</p>
      {isGameOver(game) && (
        <button className="play-again" onClick={handlePlayAgain}>Play again</button>
      )}
    </main>
  );
}