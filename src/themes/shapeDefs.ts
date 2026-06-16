import { SHAPE_COSTS } from '../economy/constants';
import type { BoardShape } from '../engine/types';

export interface ShapeDefinition {
  id: BoardShape;
  name: string;
  cost: number | null;
  unlockLevel: number | null;
}

export const DEFAULT_SHAPE_ID: BoardShape = 'rectangle';

export const SHAPES: ShapeDefinition[] = [
  { id: 'rectangle', name: 'Rectangle', cost: null, unlockLevel: null },
  { id: 'diamond', name: 'Diamond', cost: SHAPE_COSTS.diamond, unlockLevel: 10 },
  { id: 'cross', name: 'Cross', cost: SHAPE_COSTS.cross, unlockLevel: 30 },
  { id: 'hourglass', name: 'Hourglass', cost: SHAPE_COSTS.hourglass, unlockLevel: 50 },
  { id: 'hexagon', name: 'Hexagonal', cost: SHAPE_COSTS.hexagon, unlockLevel: 70 },
];

export function getShape(id: BoardShape): ShapeDefinition {
  return SHAPES.find((s) => s.id === id) ?? SHAPES[0];
}
