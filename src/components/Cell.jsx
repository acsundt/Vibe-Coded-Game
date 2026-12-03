export default function Cell({ col, row, disc, isWinning, isPreview, onHover, onFocusColumn, onClick }) {
  const className = ['cell', disc, isWinning && 'winning', isPreview && 'preview'].filter(Boolean).join(' ');
  const winText = isWinning ? ', winning disc' : '';

  return (
    <button
      className={className}
      style={{ '--fall': 6 - row }}
      aria-label={`Column ${col}, row ${row}: ${disc ?? 'empty'}${winText}`}
      onClick={() => onClick(col)}
      onMouseEnter={() => onHover(col)}
      onFocus={() => onFocusColumn(col)}
      onBlur={() => onFocusColumn(null)}
    >
      {disc && <span key={disc} className={`disc ${disc}`} aria-hidden="true" />}
    </button>
  );
}
