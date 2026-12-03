export default function Cell({ col, row, disc, isWinning, onClick }) {
  const className = ['cell', disc, isWinning && 'winning'].filter(Boolean).join(' ');
  const winText = isWinning ? ', winning disc' : '';

  return (
    <button
      className={className}
      style={{ '--fall': 6 - row }}
      aria-label={`Column ${col}, row ${row}: ${disc ?? 'empty'}${winText}`}
      onClick={() => onClick(col)}
    >
      {disc && <span key={disc} className={`disc ${disc}`} aria-hidden="true" />}
    </button>
  );
}
