import { COLUMNS, type BoardShape } from './types';

/**
 * Returns which columns (0-based) are active for a given row, for a board of
 * `rows` total rows and a fixed 9-column bounding box. Shapes are symmetric
 * masks layered onto the rectangle grid.
 */
export function activeColumnsForRow(shape: BoardShape, row: number, rows: number): boolean[] {
  const mask = new Array<boolean>(COLUMNS).fill(true);
  if (shape === 'rectangle') return mask;

  const mid = (rows - 1) / 2;
  const distFromMid = Math.abs(row - mid); // 0 at center, max at edges
  const maxDist = Math.max(mid, 1);
  const t = distFromMid / maxDist; // 0 (center) .. 1 (edge)

  if (shape === 'diamond') {
    // Narrow at top/bottom, widest at the middle row.
    const inset = Math.round(t * (COLUMNS / 2 - 1));
    return fillRange(inset, COLUMNS - 1 - inset);
  }

  if (shape === 'hourglass') {
    // Wide at top/bottom, narrowest at the middle row (opposite of diamond).
    const inset = Math.round((1 - t) * (COLUMNS / 2 - 1));
    return fillRange(inset, COLUMNS - 1 - inset);
  }

  if (shape === 'cross') {
    // Full-width band through the middle third of rows; narrow plus-arm elsewhere.
    const bandHalf = Math.max(1, Math.round(rows * 0.18));
    const inBand = distFromMid <= bandHalf;
    if (inBand) return mask;
    const armHalf = 1; // narrow vertical arm width (columns either side of center)
    const centerCol = Math.floor((COLUMNS - 1) / 2);
    return fillRange(centerCol - armHalf, centerCol + armHalf);
  }

  if (shape === 'hexagon') {
    // Hex-like silhouette: corners clipped more aggressively than diamond.
    const inset = Math.round(t * t * (COLUMNS / 2 - 1));
    return fillRange(inset, COLUMNS - 1 - inset);
  }

  return mask;
}

function fillRange(from: number, to: number): boolean[] {
  const mask = new Array<boolean>(COLUMNS).fill(false);
  for (let c = Math.max(0, from); c <= Math.min(COLUMNS - 1, to); c++) mask[c] = true;
  return mask;
}
