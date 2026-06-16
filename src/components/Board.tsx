import { useEffect, useState } from 'react';
import type { Board as BoardModel, Position } from '../engine/types';
import { Cell } from './Cell';

interface BoardProps {
  board: BoardModel;
  selected: Position | null;
  hintPair: [Position, Position] | null;
  badTap: { pos: Position; id: number } | null;
  lastMatch: { positions: Position[]; id: number } | null;
  clearEventId: number;
  bombArmed: boolean;
  exploding: boolean;
  onTapCell: (pos: Position) => void;
}

function samePos(a: Position, b: Position): boolean {
  return a.row === b.row && a.col === b.col;
}

export function Board({ board, selected, hintPair, badTap, lastMatch, clearEventId, bombArmed, exploding, onTapCell }: BoardProps) {
  const [rippling, setRippling] = useState(false);

  useEffect(() => {
    if (clearEventId === 0) return;
    setRippling(true);
    const timer = setTimeout(() => setRippling(false), 500);
    return () => clearTimeout(timer);
  }, [clearEventId]);

  return (
    <div className={`board${exploding ? ' exploding' : ''}`}>
      {board.map((row, r) =>
        row.map((cell, c) => {
          const pos: Position = { row: r, col: c };
          const isSelected = !!selected && samePos(selected, pos);
          const isHinted = !!hintPair && (samePos(hintPair[0], pos) || samePos(hintPair[1], pos));
          const isShaking = !!badTap && samePos(badTap.pos, pos);
          const isPopping = !!lastMatch && lastMatch.positions.some((p) => samePos(p, pos));
          const isRippling = rippling && r === 0;
          const shakeKey = isShaking ? badTap!.id : 0;
          const popKey = isPopping ? lastMatch!.id : 0;
          return (
            <Cell
              key={`${r}-${c}-${shakeKey}-${popKey}`}
              cell={cell}
              selected={isSelected}
              hinted={isHinted}
              shaking={isShaking}
              popping={isPopping}
              rippling={isRippling}
              bombArmed={bombArmed}
              onTap={() => onTapCell(pos)}
            />
          );
        }),
      )}
    </div>
  );
}
