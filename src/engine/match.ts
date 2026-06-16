import type { Board, Position } from './types';

export function valuesMatch(a: number, b: number): boolean {
  return a === b || a + b === 10;
}

function isGridAdjacent(a: Position, b: Position): boolean {
  if (a.row === b.row && a.col === b.col) return false;
  return Math.abs(a.row - b.row) <= 1 && Math.abs(a.col - b.col) <= 1;
}

/** All active cells, in row-major reading order. */
export function getActiveSequence(board: Board): Position[] {
  const seq: Position[] = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c].active) seq.push({ row: r, col: c });
    }
  }
  return seq;
}

function isLinearAdjacentThroughBlanks(board: Board, a: Position, b: Position, sequence: Position[]): boolean {
  const idxA = sequence.findIndex((p) => p.row === a.row && p.col === a.col);
  const idxB = sequence.findIndex((p) => p.row === b.row && p.col === b.col);
  if (idxA === -1 || idxB === -1) return false;
  const [lo, hi] = idxA < idxB ? [idxA, idxB] : [idxB, idxA];
  for (let i = lo + 1; i < hi; i++) {
    const p = sequence[i];
    if (board[p.row][p.col].value !== null) return false;
  }
  return true;
}

export function canMatch(board: Board, a: Position, b: Position, sequence?: Position[]): boolean {
  const cellA = board[a.row]?.[a.col];
  const cellB = board[b.row]?.[b.col];
  if (!cellA || !cellB) return false;
  if (!cellA.active || !cellB.active) return false;
  if (cellA.value === null || cellB.value === null) return false;
  if (a.row === b.row && a.col === b.col) return false;
  if (!valuesMatch(cellA.value, cellB.value)) return false;

  if (isGridAdjacent(a, b)) return true;
  const seq = sequence ?? getActiveSequence(board);
  return isLinearAdjacentThroughBlanks(board, a, b, seq);
}

/** Scans the whole board for one valid move, used for hints and stuck-detection. Returns null if none exists. */
export function findAnyValidMove(board: Board): [Position, Position] | null {
  const sequence = getActiveSequence(board);
  const filled = sequence.filter((p) => board[p.row][p.col].value !== null);
  for (let i = 0; i < filled.length; i++) {
    for (let j = i + 1; j < filled.length; j++) {
      if (canMatch(board, filled[i], filled[j], sequence)) {
        return [filled[i], filled[j]];
      }
    }
  }
  return null;
}

export function isBoardCleared(board: Board): boolean {
  return board.every((row) => row.every((cell) => cell.value === null));
}

export function remainingValuesInOrder(board: Board): number[] {
  const sequence = getActiveSequence(board);
  const values: number[] = [];
  for (const p of sequence) {
    const v = board[p.row][p.col].value;
    if (v !== null) values.push(v);
  }
  return values;
}
