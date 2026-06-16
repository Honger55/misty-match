interface StuckModalProps {
  reason: 'stuck' | 'timeout';
  canAddRow: boolean;
  onAddRow: () => void;
  onRestart: () => void;
  onHome: () => void;
}

export function StuckModal({ reason, canAddRow, onAddRow, onRestart, onHome }: StuckModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>{reason === 'timeout' ? "Time's Up!" : 'No Moves Left'}</h2>
        <p>{reason === 'timeout' ? 'You ran out of time.' : "There's no valid match left on the board."}</p>
        <div className="modal-actions">
          <button className="btn secondary" onClick={onHome}>
            Home
          </button>
          <button className="btn secondary" onClick={onRestart}>
            Restart
          </button>
          {canAddRow && (
            <button className="btn" onClick={onAddRow}>
              Add Row
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
