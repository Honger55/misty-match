import { BOOSTER_COSTS } from '../economy/constants';
import { usePlayerStore } from '../state/playerStore';

interface BoosterBarProps {
  freeAddRowsRemaining: number;
  bombArmed: boolean;
  onHint: () => void;
  onToggleBomb: () => void;
  onUndo: () => void;
  onAddRow: () => void;
  canUndo: boolean;
}

function affordLabel(stock: number, cost: number, free: boolean): string {
  if (free) return 'Free';
  if (stock > 0) return `x${stock}`;
  return `${cost}c`;
}

export function BoosterBar({ freeAddRowsRemaining, bombArmed, onHint, onToggleBomb, onUndo, onAddRow, canUndo }: BoosterBarProps) {
  const boosterStock = usePlayerStore((s) => s.boosterStock);
  const coins = usePlayerStore((s) => s.coins);
  const dailyFreeBoosterUsage = usePlayerStore((s) => s.dailyFreeBoosterUsage);

  const hintFreeLeft = Math.max(0, 1 - dailyFreeBoosterUsage.hint);
  const undoFreeLeft = Math.max(0, 1 - dailyFreeBoosterUsage.undo);

  const canHint = hintFreeLeft > 0 || boosterStock.hint > 0 || coins >= BOOSTER_COSTS.hint;
  const canBomb = boosterStock.bomb > 0 || coins >= BOOSTER_COSTS.bomb;
  const canAddRow = freeAddRowsRemaining > 0 || boosterStock.extraRowAdd > 0 || coins >= BOOSTER_COSTS.extraRowAdd;

  return (
    <div className="booster-bar">
      <button className="booster-btn" onClick={onHint} disabled={!canHint}>
        <span className="emoji">💡</span>
        <span>Hint</span>
        <span>{affordLabel(boosterStock.hint, BOOSTER_COSTS.hint, hintFreeLeft > 0)}</span>
      </button>
      <button className={`booster-btn${bombArmed ? ' armed' : ''}`} onClick={onToggleBomb} disabled={!canBomb}>
        <span className="emoji">💣</span>
        <span>Bomb</span>
        <span>{affordLabel(boosterStock.bomb, BOOSTER_COSTS.bomb, false)}</span>
      </button>
      <button className="booster-btn" onClick={onUndo} disabled={!canUndo}>
        <span className="emoji">↩️</span>
        <span>Undo</span>
        <span>{affordLabel(boosterStock.undo, BOOSTER_COSTS.undo, undoFreeLeft > 0)}</span>
      </button>
      <button className="booster-btn" onClick={onAddRow} disabled={!canAddRow}>
        <span className="emoji">➕</span>
        <span>Add Row</span>
        <span>{affordLabel(boosterStock.extraRowAdd, BOOSTER_COSTS.extraRowAdd, freeAddRowsRemaining > 0)}</span>
      </button>
    </div>
  );
}
