import { useState } from 'react';
import Board from './components/Board.jsx';
import Status from './components/Status.jsx';
import { createGame, dropDisc, isColumnFull, isGameOver } from './game/logic.js';
import { PLAYER_NAMES } from './game/constants.js';

export default function App() {
  const [game, setGame] = useState(createGame);
  const [message, setMessage] = useState('');

  function handleColumnClick(col) {
    if (isGameOver(game)) return;

    if (isColumnFull(game, col)) {
      setMessage(`Column ${col} is full. ${PLAYER_NAMES[game.player]}, choose another column.`);
      return;
    }
    setMessage('');
    setGame(dropDisc(game, col));
  }

  return (
    <main>
      <h1>Connect Four</h1>
      <Status player={game.player} winner={game.winner} isDraw={game.isDraw} />
      <Board board={game.board} onColumnClick={handleColumnClick} />
      <p className="message" aria-live="polite">{message}</p>
    </main>
  );
}