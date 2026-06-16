import type { LevelDifficultyConfig } from '../engine/types';
import type { SoundPackId } from '../sound/soundPackDefs';

export const TOTAL_LEVELS = 100;
export const LEVELS_PER_TIER = 10;
export const TIER_COUNT = TOTAL_LEVELS / LEVELS_PER_TIER;

export function tierForLevel(level: number): number {
  return Math.floor((level - 1) / LEVELS_PER_TIER); // 0..9
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

/**
 * Derives the difficulty config for a given level (1-100) from a smooth
 * tier-based progression: gentle for levels 1-9, a noticeable step at every
 * 10th level, never so steep it becomes unbeatable.
 */
export function getLevelConfig(level: number): LevelDifficultyConfig {
  const lvl = clamp(level, 1, TOTAL_LEVELS);
  const tier = tierForLevel(lvl);

  const startRows = 4 + tier; // 4 (tier 0) .. 13 (tier 9)
  const maxRows = startRows + 9; // generous headroom for Add Row escapes

  // Smooth continuous ramp across all 100 levels, plus a small bump right at
  // each tier boundary so every 10th level feels like a real step up.
  const continuousRamp = (lvl - 1) / (TOTAL_LEVELS - 1); // 0..1
  const tierBump = lvl % LEVELS_PER_TIER === 0 ? 0.06 : 0;
  const difficultyBias = clamp(0.05 + continuousRamp * 0.8 + tierBump, 0.05, 0.95);

  // Free Add Row baseline per level decreases as tiers advance (extra uses
  // still available for coins - see economy/boosters).
  const freeAddRows = tier < 3 ? 2 : tier < 6 ? 1 : 0;

  // Time pressure is optional and only appears from the midgame onward.
  const timePressureSeconds =
    tier >= 4 && lvl % 4 === 0 ? clamp(110 - tier * 8, 45, 110) : null;

  return {
    level: lvl,
    startRows,
    maxRows,
    difficultyBias,
    freeAddRows,
    timePressureSeconds,
  };
}

export interface LevelMilestone {
  level: number;
  description: string;
  unlock:
    | { type: 'shape'; id: 'diamond' | 'cross' | 'hourglass' | 'hexagon' }
    | { type: 'theme'; id: string }
    | { type: 'soundPack'; id: SoundPackId }
    | { type: 'chest'; id: 'legendary' }
    | { type: 'spinSlot' };
}

export const LEVEL_MILESTONES: LevelMilestone[] = [
  { level: 10, description: 'Diamond board shape unlocked', unlock: { type: 'shape', id: 'diamond' } },
  { level: 20, description: 'First premium theme unlocked', unlock: { type: 'theme', id: 'dark-gothic' } },
  { level: 30, description: 'Cross board shape unlocked', unlock: { type: 'shape', id: 'cross' } },
  { level: 40, description: 'Exclusive sound pack unlocked', unlock: { type: 'soundPack', id: 'gothic' } },
  { level: 50, description: 'Hourglass board shape unlocked', unlock: { type: 'shape', id: 'hourglass' } },
  { level: 50, description: 'Legendary chest unlocked', unlock: { type: 'chest', id: 'legendary' } },
  { level: 60, description: 'Second premium theme unlocked', unlock: { type: 'theme', id: 'ocean-deep' } },
  { level: 70, description: 'Hexagonal board shape unlocked', unlock: { type: 'shape', id: 'hexagon' } },
  { level: 80, description: 'Third premium theme unlocked', unlock: { type: 'theme', id: 'space' } },
  { level: 80, description: 'Bonus spin wheel slot unlocked', unlock: { type: 'spinSlot' } },
  { level: 90, description: 'Fourth premium theme unlocked', unlock: { type: 'theme', id: 'enchanted-forest' } },
  { level: 100, description: 'Misty Legendary theme unlocked', unlock: { type: 'theme', id: 'misty-legendary' } },
];

export function milestonesForLevel(level: number): LevelMilestone[] {
  return LEVEL_MILESTONES.filter((m) => m.level === level);
}
