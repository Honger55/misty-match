import type { SpinPrize, StreakState } from './types';

interface WeightedSegment {
  weight: number;
  build: () => SpinPrize;
}

const SEGMENTS: WeightedSegment[] = [
  { weight: 20, build: () => ({ type: 'coins', amount: 25, label: '25 Coins' }) },
  { weight: 20, build: () => ({ type: 'coins', amount: 50, label: '50 Coins' }) },
  { weight: 15, build: () => ({ type: 'coins', amount: 75, label: '75 Coins' }) },
  { weight: 12, build: () => ({ type: 'coins', amount: 100, label: '100 Coins' }) },
  { weight: 8, build: () => ({ type: 'coins', amount: 150, label: '150 Coins' }) },
  { weight: 5, build: () => ({ type: 'coins', amount: 200, label: '200 Coins' }) },
  { weight: 8, build: () => ({ type: 'booster', amount: 1, boosterId: 'hint', label: 'Free Hint' }) },
  { weight: 6, build: () => ({ type: 'booster', amount: 1, boosterId: 'undo', label: 'Free Undo' }) },
  { weight: 4, build: () => ({ type: 'booster', amount: 1, boosterId: 'bomb', label: 'Free Bomb' }) },
  { weight: 5, build: () => ({ type: 'booster', amount: 1, boosterId: 'extraRowAdd', label: 'Free Row Add' }) },
  { weight: 3, build: () => ({ type: 'themeFragment', amount: 1, label: 'Theme Fragment' }) },
  { weight: 4, build: () => ({ type: 'bonusStars', amount: 1, label: 'Bonus Star' }) },
];

const TOTAL_WEIGHT = SEGMENTS.reduce((sum, s) => sum + s.weight, 0);

export function spinWheel(rng: () => number = Math.random): SpinPrize {
  let roll = rng() * TOTAL_WEIGHT;
  for (const segment of SEGMENTS) {
    if (roll < segment.weight) return segment.build();
    roll -= segment.weight;
  }
  return SEGMENTS[0].build();
}

/** Number of spins available today: a 7-day streak grants a second spin, and
 * the level-80 milestone permanently unlocks one extra slot. */
export function spinsAllowedToday(streak: StreakState, bonusSlotUnlocked: boolean): number {
  let spins = 1;
  if (streak.currentStreak > 0 && streak.currentStreak % 7 === 0) spins += 1;
  if (bonusSlotUnlocked) spins += 1;
  return spins;
}
