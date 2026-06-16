import { COLUMNS, type Board, type BoardShape, type Cell, type LevelDifficultyConfig } from './types';
import { activeColumnsForRow } from './shapes';
import { mulberry32, randInt } from './random';

interface PairToken {
  value: number;
}

/** Builds a list of values where consecutive entries are paired (equal or sum-to-10) partners. */
function buildPairedTokens(count: number, rng: () => number): PairToken[] {
  const tokens: PairToken[] = [];
  const pairCount = Math.floor(count / 2);
  for (let i = 0; i < pairCount; i++) {
    const v1 = randInt(rng, 1, 9);
    const useSum10 = rng() < 0.5 && v1 !== 5;
    const v2 = useSum10 ? 10 - v1 : v1;
    tokens.push({ value: v1 }, { value: v2 });
  }
  if (count % 2 === 1) tokens.push({ value: randInt(rng, 1, 9) });
  return tokens;
}

/**
 * Shuffle that keeps paired partners close together at low `spread`, and
 * scatters them across the whole board at high `spread` (0..1).
 */
function localityShuffle<T>(arr: T[], spread: number, rng: () => number): T[] {
  const out = arr.slice();
  const window = Math.max(2, Math.round(2 + spread * (out.length - 2)));
  for (let i = out.length - 1; i > 0; i--) {
    const lo = Math.max(0, i - window);
    const j = lo + Math.floor(rng() * (i - lo + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function buildEmptyBoard(rows: number, shape: BoardShape): Board {
  const board: Board = [];
  for (let r = 0; r < rows; r++) {
    const activeMask = activeColumnsForRow(shape, r, rows);
    const row: Cell[] = [];
    for (let c = 0; c < COLUMNS; c++) {
      row.push({ value: null, active: activeMask[c] });
    }
    board.push(row);
  }
  return board;
}

export function generateLevelBoard(config: LevelDifficultyConfig, shape: BoardShape, seed: number): Board {
  const rng = mulberry32(seed);
  const board = buildEmptyBoard(config.startRows, shape);

  const activePositions: Array<{ row: number; col: number }> = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < COLUMNS; c++) {
      if (board[r][c].active) activePositions.push({ row: r, col: c });
    }
  }

  const tokens = buildPairedTokens(activePositions.length, rng);
  const placed = localityShuffle(tokens, config.difficultyBias, rng);

  activePositions.forEach((pos, i) => {
    board[pos.row][pos.col].value = placed[i].value;
  });

  return board;
}

/** Builds new rows by duplicating the current remaining (non-null) values in their reading order, used by the Add Row action. */
export function buildAddedRows(remainingValues: number[], shape: BoardShape, existingRowCount: number): Board {
  const rowsNeeded = Math.ceil(remainingValues.length / COLUMNS) || 1;
  const newRows = buildEmptyBoard(rowsNeeded, shape).map((row, ri) => {
    const activeMask = activeColumnsForRow(shape, existingRowCount + ri, existingRowCount + rowsNeeded);
    return row.map((cell, ci) => ({ ...cell, active: activeMask[ci] }));
  });

  let i = 0;
  for (const row of newRows) {
    for (const cell of row) {
      if (!cell.active) continue;
      if (i < remainingValues.length) {
        cell.value = remainingValues[i++];
      } else {
        cell.active = false;
      }
    }
  }
  return newRows;
}
