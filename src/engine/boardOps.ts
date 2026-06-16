import type { Board, Position, BoardShape } from './types';
import { buildAddedRows, buildEmptyBoard } from './generateBoard';
import { activeColumnsForRow } from './shapes';
import { remainingValuesInOrder } from './match';

export interface ApplyMatchResult {
  board: Board;
  clearedRowCount: number;
}

function isRowFullyCleared(row: Board[number]): boolean {
  return row.every((cell) => !cell.active || cell.value === null);
}

/** Removes the two matched cells, then collapses any rows that just became
 * fully cleared by shifting the rows above them down and inserting a fresh
 * empty row (masked for the board's shape) at the top. Only the rows that
 * held the two matched cells can possibly have just become empty, so those
 * are the only ones checked - a board-wide rescan would also re-match the
 * freshly inserted empty row and loop forever. */
export function applyMatch(board: Board, a: Position, b: Position, shape: BoardShape = 'rectangle'): ApplyMatchResult {
  const next: Board = board.map((row) => row.map((cell) => ({ ...cell })));
  next[a.row][a.col].value = null;
  next[b.row][b.col].value = null;

  const columns = next[0]?.length ?? 0;
  const candidateRows = Array.from(new Set([a.row, b.row])).sort((x, y) => x - y);
  let clearedRowCount = 0;

  for (const rowIndex of candidateRows) {
    if (!isRowFullyCleared(next[rowIndex])) continue;
    next.splice(rowIndex, 1);
    const topMask = activeColumnsForRow(shape, 0, next.length + 1);
    next.unshift(Array.from({ length: columns }, (_, c) => ({ value: null, active: topMask[c] })));
    clearedRowCount++;
  }

  return { board: next, clearedRowCount };
}

/** Appends duplicate rows of all remaining tiles to the bottom of the board (the Add Row action). */
export function addRow(board: Board, shape: BoardShape, maxRows: number): { board: Board; added: boolean } {
  const remaining = remainingValuesInOrder(board);
  if (remaining.length === 0) return { board, added: false };

  const newRows = buildAddedRows(remaining, shape, board.length);
  if (board.length + newRows.length > maxRows) return { board, added: false };

  return { board: [...board, ...newRows], added: true };
}

export function cloneBoard(board: Board): Board {
  return board.map((row) => row.map((cell) => ({ ...cell })));
}

export function emptyBoardLike(rows: number, shape: BoardShape): Board {
  return buildEmptyBoard(rows, shape);
}
