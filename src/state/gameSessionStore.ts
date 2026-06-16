import { create } from 'zustand';
import type { Board, BoardShape, LevelDifficultyConfig, Position } from '../engine/types';
import { generateLevelBoard } from '../engine/generateBoard';
import { applyMatch, addRow as addRowOp, cloneBoard } from '../engine/boardOps';
import { canMatch, findAnyValidMove, isBoardCleared, getActiveSequence } from '../engine/match';
import { getLevelConfig } from '../levels/levelConfig';
import { calculateStars, coinsForClear } from '../economy/stars';
import { BOOSTER_COSTS } from '../economy/constants';
import { usePlayerStore } from './playerStore';
import { audioEngine } from '../sound/audioEngine';

export type SessionStatus = 'playing' | 'won' | 'stuck' | 'timeout';

interface GameSessionState {
  level: number;
  config: LevelDifficultyConfig | null;
  shape: BoardShape;
  board: Board;
  selected: Position | null;
  movesUsed: number;
  boostersUsed: number;
  freeAddRowsUsedThisLevel: number;
  history: Board[];
  timeRemainingSeconds: number | null;
  status: SessionStatus;
  hintPair: [Position, Position] | null;
  idealPairs: number;
  lastResult: { stars: 0 | 1 | 2 | 3; score: number; coins: number; isFirstClear: boolean } | null;
  clearEventId: number;
  badTap: { pos: Position; id: number } | null;
  lastMatch: { positions: Position[]; id: number } | null;

  startLevel: (level: number) => void;
  selectCell: (pos: Position) => void;
  useHint: () => void;
  useBomb: (pos: Position) => void;
  useUndo: () => void;
  useAddRow: () => void;
  tickTimer: () => void;
  restartLevel: () => void;
}

function countActiveCells(board: Board): number {
  let n = 0;
  for (const row of board) for (const cell of row) if (cell.active) n++;
  return n;
}

function checkStuckOrWon(board: Board): SessionStatus {
  if (isBoardCleared(board)) return 'won';
  if (!findAnyValidMove(board)) return 'stuck';
  return 'playing';
}

export const useGameSessionStore = create<GameSessionState>((set, get) => ({
  level: 1,
  config: null,
  shape: 'rectangle',
  board: [],
  selected: null,
  movesUsed: 0,
  boostersUsed: 0,
  freeAddRowsUsedThisLevel: 0,
  history: [],
  timeRemainingSeconds: null,
  status: 'playing',
  hintPair: null,
  idealPairs: 0,
  lastResult: null,
  clearEventId: 0,
  badTap: null,
  lastMatch: null,

  startLevel: (level) => {
    const config = getLevelConfig(level);
    const shape = usePlayerStore.getState().selectedShape;
    const seed = level * 7919 + 13;
    const board = generateLevelBoard(config, shape, seed);
    set({
      level,
      config,
      shape,
      board,
      selected: null,
      movesUsed: 0,
      boostersUsed: 0,
      freeAddRowsUsedThisLevel: 0,
      history: [],
      timeRemainingSeconds: config.timePressureSeconds,
      status: 'playing',
      hintPair: null,
      idealPairs: Math.round(countActiveCells(board) / 2),
      lastResult: null,
      clearEventId: 0,
      badTap: null,
      lastMatch: null,
    });
  },

  restartLevel: () => get().startLevel(get().level),

  selectCell: (pos) => {
    const s = get();
    if (s.status !== 'playing') return;
    const cell = s.board[pos.row]?.[pos.col];
    if (!cell || !cell.active || cell.value === null) return;

    if (!s.selected) {
      set({ selected: pos });
      return;
    }

    if (s.selected.row === pos.row && s.selected.col === pos.col) {
      set({ selected: null });
      return;
    }

    const sequence = getActiveSequence(s.board);
    if (canMatch(s.board, s.selected, pos, sequence)) {
      const { board: nextBoard, clearedRowCount } = applyMatch(s.board, s.selected, pos, s.shape);
      audioEngine.playSfx('matchPop');
      if (clearedRowCount > 0) audioEngine.playSfx('rowClear');
      const nextStatus = checkStuckOrWon(nextBoard);
      set({
        board: nextBoard,
        selected: null,
        movesUsed: s.movesUsed + 1,
        history: [...s.history, cloneBoard(s.board)],
        hintPair: null,
        status: nextStatus,
        clearEventId: clearedRowCount > 0 ? s.clearEventId + 1 : s.clearEventId,
        lastMatch: { positions: [s.selected, pos], id: Date.now() },
      });
    } else {
      audioEngine.playSfx('badTap');
      set({ selected: pos, badTap: { pos, id: Date.now() } });
    }
  },

  useHint: () => {
    const s = get();
    if (s.status !== 'playing') return;
    const source = usePlayerStore.getState().consumeBooster('hint');
    if (source === 'insufficient') return;
    const move = findAnyValidMove(s.board);
    audioEngine.playSfx('boosterUse');
    set({ hintPair: move, boostersUsed: s.boostersUsed + 1 });
  },

  useBomb: (pos) => {
    const s = get();
    if (s.status !== 'playing') return;
    const cell = s.board[pos.row]?.[pos.col];
    if (!cell || !cell.active || cell.value === null) return;
    const source = usePlayerStore.getState().consumeBooster('bomb');
    if (source === 'insufficient') return;

    const { board: collapsed, clearedRowCount } = applyMatch(s.board, pos, pos, s.shape); // clearing the same cell twice is harmless; reuses the collapse pass
    audioEngine.playSfx('boosterUse');
    if (clearedRowCount > 0) audioEngine.playSfx('rowClear');
    set({
      board: collapsed,
      history: [...s.history, cloneBoard(s.board)],
      boostersUsed: s.boostersUsed + 1,
      status: checkStuckOrWon(collapsed),
      selected: null,
      clearEventId: clearedRowCount > 0 ? s.clearEventId + 1 : s.clearEventId,
      lastMatch: { positions: [pos], id: Date.now() },
    });
  },

  useUndo: () => {
    const s = get();
    if (s.history.length === 0) return;
    const source = usePlayerStore.getState().consumeBooster('undo');
    if (source === 'insufficient') return;
    const prevBoard = s.history[s.history.length - 1];
    audioEngine.playSfx('boosterUse');
    set({
      board: prevBoard,
      history: s.history.slice(0, -1),
      movesUsed: Math.max(0, s.movesUsed - 1),
      boostersUsed: s.boostersUsed + 1,
      status: 'playing',
      selected: null,
      hintPair: null,
    });
  },

  useAddRow: () => {
    const s = get();
    if (s.status !== 'playing' || !s.config) return;
    const isFree = s.freeAddRowsUsedThisLevel < s.config.freeAddRows;
    if (!isFree) {
      const player = usePlayerStore.getState();
      if (player.boosterStock.extraRowAdd > 0) {
        player.consumeBooster('extraRowAdd');
      } else if (player.coins >= BOOSTER_COSTS.extraRowAdd) {
        player.consumeBooster('extraRowAdd');
      } else {
        return;
      }
    }

    const { board: nextBoard, added } = addRowOp(s.board, s.shape, s.config.maxRows);
    if (!added) return;
    audioEngine.playSfx('boosterUse');
    set({
      board: nextBoard,
      history: [...s.history, cloneBoard(s.board)],
      freeAddRowsUsedThisLevel: isFree ? s.freeAddRowsUsedThisLevel + 1 : s.freeAddRowsUsedThisLevel,
      boostersUsed: isFree ? s.boostersUsed : s.boostersUsed + 1,
      status: checkStuckOrWon(nextBoard),
      hintPair: null,
    });
  },

  tickTimer: () => {
    const s = get();
    if (s.timeRemainingSeconds === null || s.status !== 'playing') return;
    const next = s.timeRemainingSeconds - 1;
    if (next <= 0) {
      set({ timeRemainingSeconds: 0, status: 'timeout' });
    } else {
      set({ timeRemainingSeconds: next });
    }
  },
}));

/** Computes and records the result for a just-won level; call once when status flips to 'won'. */
export function finalizeLevelResult(): { stars: 0 | 1 | 2 | 3; score: number; coins: number; isFirstClear: boolean } {
  const s = useGameSessionStore.getState();
  const { stars, score } = calculateStars({
    idealPairs: s.idealPairs,
    movesUsed: s.movesUsed,
    boostersUsed: s.boostersUsed,
    timeUsedSeconds: s.config?.timePressureSeconds != null ? s.config.timePressureSeconds - (s.timeRemainingSeconds ?? 0) : null,
    timeLimitSeconds: s.config?.timePressureSeconds ?? null,
  });

  const { isFirstClear } = usePlayerStore.getState().recordLevelResult(s.level, stars, score);
  const coins = coinsForClear(stars, isFirstClear);
  usePlayerStore.getState().earnCoins(coins);
  audioEngine.playSfx('levelComplete');

  const result = { stars, score, coins, isFirstClear };
  useGameSessionStore.setState({ lastResult: result });
  return result;
}
