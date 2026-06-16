export type BoardShape = 'rectangle' | 'diamond' | 'cross' | 'hourglass' | 'hexagon';

export const COLUMNS = 9;

/** A single board cell. `null` value means the slot is empty/cleared. `active=false` means the slot doesn't exist for the current board shape (never playable). */
export interface Cell {
  value: number | null;
  active: boolean;
}

export type Board = Cell[][]; // rows top-to-bottom, each row has COLUMNS entries

export interface Position {
  row: number;
  col: number;
}

export interface MatchResult {
  a: Position;
  b: Position;
  clearedRows: number[]; // row indices that became fully empty as a result, before collapse
}

export interface LevelDifficultyConfig {
  level: number;
  startRows: number;
  maxRows: number;
  /** Higher = number distribution skews toward harder-to-spot pairs (more unique values, fewer obvious 10-sum duplicates nearby). 0..1 */
  difficultyBias: number;
  freeAddRows: number;
  timePressureSeconds: number | null; // null = no timer
}
