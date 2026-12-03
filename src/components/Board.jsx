import Cell from './Cell.jsx';
import { useId, useState } from 'react';
import { COLS, ROWS } from '../game/constants.js';

export default function Board({ ref, board, winningCells, onColumnClick, activePlayer, exitingDiscs = [], onExitComplete }) {
  const [hoveredColumn, setHoveredColumn] = useState(null);
  const [focusedColumn, setFocusedColumn] = useState(null);
  const selectedColumn = hoveredColumn ?? focusedColumn;
  const id = useId();
  const maskId = `${id}-holes`;
  const faceId = `${id}-face`;
  const rimId = `${id}-rim`;
  const winning = new Set(winningCells.map(([col, row]) => `${col}-${row}`));
  const cells = [];
  // Draw the top row first, so row 0 ends up at the bottom.
  for (let row = ROWS - 1; row >= 0; row--) {
    for (let col = 0; col < COLS; col++) {
      cells.push(
        <Cell
          key={`${col}-${row}`}
          col={col}
          row={row}
          disc={board[col][row]}
          isWinning={winning.has(`${col}-${row}`)}
          isPreview={!!activePlayer && row === ROWS - 1 && col === selectedColumn && !board[col][ROWS - 1]}
          onHover={setHoveredColumn}
          onFocusColumn={setFocusedColumn}
          onClick={onColumnClick}
        />
      );
    }
  }
  const holes = Array.from({ length: ROWS * COLS }, (_, index) => ({
    x: 70 + (index % COLS) * 100,
    y: 70 + Math.floor(index / COLS) * 100,
  }));

  return (
    <div ref={ref} className={winning.size ? 'board won' : 'board'} aria-busy={exitingDiscs.length > 0}
      data-player={activePlayer} onMouseLeave={() => setHoveredColumn(null)}>
      <div className="board-playfield">
        <div className="board-cells">{cells}</div>
        {exitingDiscs.length > 0 && (
          <div className="falling-discs" aria-hidden="true">
            {exitingDiscs.map((disc, index) => (
              <span key={index} className={`disc exiting ${disc.color}`}
                style={{ left: disc.left, top: disc.top, width: disc.width, height: disc.height,
                  '--exit-distance': `${disc.distance}px` }}
                onAnimationEnd={index === exitingDiscs.length - 1 ? onExitComplete : undefined} />
            ))}
          </div>
        )}
        {/* A single perforated front panel occludes discs throughout their fall. */}
        <svg className="board-face" viewBox="0 0 740 640" aria-hidden="true">
          <defs>
            <linearGradient id={faceId} x2="0.2" y2="1">
              <stop stopColor="#337ff0" />
              <stop offset="0.48" stopColor="#2165dc" />
              <stop offset="1" stopColor="#164fb6" />
            </linearGradient>
            <linearGradient id={rimId} x2="0" y2="1">
              <stop stopColor="#123e8f" />
              <stop offset="0.5" stopColor="#377bda" />
              <stop offset="1" stopColor="#67a0f0" />
            </linearGradient>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="740" height="640">
              <rect width="740" height="640" fill="white" />
              {holes.map(({ x, y }) => <circle key={`${x}-${y}`} cx={x} cy={y} r="39" fill="black" />)}
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            <rect x="2" y="2" width="736" height="636" rx="15" fill={`url(#${faceId})`} stroke="#14376f" strokeWidth="4" />
            <rect x="7" y="7" width="726" height="626" rx="11" fill="none" stroke="#71a5f3" strokeOpacity="0.55" strokeWidth="3" />
            {holes.map(({ x, y }) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y + 2} r="44" fill="none" stroke="#11459e" strokeWidth="5" />
                <circle cx={x} cy={y} r="41" fill="none" stroke={`url(#${rimId})`} strokeWidth="6" />
              </g>
            ))}
            <path d="M30 14 H710" stroke="#103c80" strokeWidth="9" />
            <path d="M30 19 H710" stroke="#70a0e9" strokeOpacity="0.65" strokeWidth="2" />
          </g>
        </svg>
      </div>
      <div className="board-foot left" aria-hidden="true" />
      <div className="board-foot right" aria-hidden="true" />
    </div>
  );
}
