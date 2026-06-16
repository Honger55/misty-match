import { describe, it, expect } from 'vitest';
import { valuesMatch, canMatch, findAnyValidMove, isBoardCleared } from '../match';
import { applyMatch, addRow } from '../boardOps';
import { generateLevelBoard, buildEmptyBoard } from '../generateBoard';
import { getLevelConfig } from '../../levels/levelConfig';
import type { Board } from '../types';

function makeRow(values: Array<number | null>): Board[number] {
  return values.map((v) => ({ value: v, active: true }));
}

describe('valuesMatch', () => {
  it('matches equal values', () => {
    expect(valuesMatch(4, 4)).toBe(true);
  });
  it('matches values summing to 10', () => {
    expect(valuesMatch(3, 7)).toBe(true);
  });
  it('rejects non-matching values', () => {
    expect(valuesMatch(3, 4)).toBe(false);
  });
});

describe('canMatch', () => {
  it('allows grid-adjacent matching pairs', () => {
    const board: Board = [makeRow([3, 7, 1]), makeRow([9, 9, 9])];
    expect(canMatch(board, { row: 0, col: 0 }, { row: 0, col: 1 })).toBe(true);
  });

  it('allows matches connected through cleared cells in reading order', () => {
    const board: Board = [makeRow([5, null, null, 5])];
    expect(canMatch(board, { row: 0, col: 0 }, { row: 0, col: 3 })).toBe(true);
  });

  it('rejects matches blocked by an un-cleared cell between them', () => {
    const board: Board = [makeRow([5, 2, null, 5])];
    expect(canMatch(board, { row: 0, col: 0 }, { row: 0, col: 3 })).toBe(false);
  });

  it('rejects mismatched values', () => {
    const board: Board = [makeRow([5, null, null, 4])];
    expect(canMatch(board, { row: 0, col: 0 }, { row: 0, col: 3 })).toBe(false);
  });
});

describe('applyMatch', () => {
  it('clears both cells', () => {
    const board: Board = [makeRow([5, 5])];
    const { board: next } = applyMatch(board, { row: 0, col: 0 }, { row: 0, col: 1 });
    expect(next[0][0].value).toBeNull();
    expect(next[0][1].value).toBeNull();
  });

  it('collapses a fully-cleared row by shifting rows above it down', () => {
    const board: Board = [makeRow([1, 9]), makeRow([5, null])];
    const { board: next, clearedRowCount } = applyMatch(board, { row: 1, col: 0 }, { row: 1, col: 0 });
    // second row already has a 5/null; clearing col0 (5) empties row 1 entirely.
    expect(clearedRowCount).toBe(1);
    expect(next).toHaveLength(2);
    expect(next[1][0].value).toBe(1);
    expect(next[1][1].value).toBe(9);
    expect(next[0].every((c) => c.value === null)).toBe(true);
  });
});

describe('findAnyValidMove / isBoardCleared', () => {
  it('finds a move when one exists', () => {
    const board: Board = [makeRow([3, 7])];
    expect(findAnyValidMove(board)).not.toBeNull();
  });

  it('returns null when no move exists', () => {
    const board: Board = [makeRow([3, 4])];
    expect(findAnyValidMove(board)).toBeNull();
  });

  it('detects a fully cleared board', () => {
    const board: Board = [makeRow([null, null])];
    expect(isBoardCleared(board)).toBe(true);
  });
});

describe('generateLevelBoard', () => {
  it('is deterministic for a given seed', () => {
    const config = getLevelConfig(1);
    const a = generateLevelBoard(config, 'rectangle', 42);
    const b = generateLevelBoard(config, 'rectangle', 42);
    expect(a).toEqual(b);
  });

  it('produces only pair-able values across the whole board (equal or sum-10 partner exists)', () => {
    const config = getLevelConfig(5);
    const board = generateLevelBoard(config, 'rectangle', 99);
    const values = board.flat().map((c) => c.value).filter((v): v is number => v !== null);
    const counts = new Map<number, number>();
    for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
    for (const v of values) {
      const partner = v === 5 ? 5 : 10 - v;
      const ownCount = counts.get(v) ?? 0;
      const selfPairable = ownCount > 1;
      const partnerAvailable = (counts.get(partner) ?? 0) > 0;
      expect(selfPairable || partnerAvailable || v === partner).toBe(true);
    }
  });
});

describe('addRow', () => {
  it('duplicates remaining values and appends them as new rows', () => {
    const board: Board = [makeRow([3, 7, null])];
    const { board: next, added } = addRow(board, 'rectangle', 10);
    expect(added).toBe(true);
    expect(next).toHaveLength(2);
    const appendedValues = next[1].filter((c) => c.active).map((c) => c.value);
    expect(appendedValues.slice(0, 2)).toEqual([3, 7]);
  });

  it('refuses to add rows beyond maxRows', () => {
    const board: Board = buildEmptyBoard(2, 'rectangle').map((row) => row.map((c) => ({ ...c, value: 5 })));
    const { added } = addRow(board, 'rectangle', 2);
    expect(added).toBe(false);
  });
});
