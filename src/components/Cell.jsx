export default function Cell({ col, row, disc, onClick }) {
  return (
    <button
      className={disc ? `cell ${disc}` : 'cell'}
      aria-label={`Column ${col}, row ${row}: ${disc ?? 'empty'}`}
      onClick={() => onClick(col)}
    />
  );
}
