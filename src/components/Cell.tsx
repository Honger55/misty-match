import type { Cell as CellModel } from '../engine/types';

interface CellProps {
  cell: CellModel;
  selected: boolean;
  hinted: boolean;
  shaking: boolean;
  popping: boolean;
  rippling?: boolean;
  bombArmed: boolean;
  onTap: () => void;
}

export function Cell({ cell, selected, hinted, shaking, popping, rippling, bombArmed, onTap }: CellProps) {
  if (!cell.active) {
    return <div className="cell inactive" />;
  }

  const filled = cell.value !== null;
  const classes = [
    'cell',
    filled ? 'filled' : 'empty',
    selected ? 'selected' : '',
    hinted ? 'hinted' : '',
    shaking ? 'shake' : '',
    bombArmed && filled ? 'bomb-armed-target' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} onClick={onTap} disabled={!filled} aria-label={filled ? `Tile ${cell.value}` : 'Empty slot'}>
      {filled ? cell.value : ''}
      {popping && <span className="pop-particle" />}
      {rippling && <span className="row-ripple" />}
    </button>
  );
}
