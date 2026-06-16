import { COIN_RATES } from './constants';

export interface StarInput {
  idealPairs: number;
  movesUsed: number;
  boostersUsed: number;
  timeUsedSeconds: number | null;
  timeLimitSeconds: number | null;
}

export interface StarResult {
  stars: 1 | 2 | 3;
  score: number;
}

/** Efficiency-based star rating: fewer wasted moves, fewer boosters, and
 * finishing comfortably inside any time limit all push the score up. */
export function calculateStars(input: StarInput): StarResult {
  const efficiency = input.movesUsed > 0 ? Math.min(1, input.idealPairs / input.movesUsed) : 1;
  const boosterPenalty = input.boostersUsed * 8;
  const timePenalty =
    input.timeLimitSeconds && input.timeUsedSeconds !== null && input.timeUsedSeconds / input.timeLimitSeconds > 0.85
      ? 15
      : 0;

  const score = Math.max(0, Math.min(100, efficiency * 100 - boosterPenalty - timePenalty));
  const stars: StarResult['stars'] = score >= 85 ? 3 : score >= 60 ? 2 : 1;
  return { stars, score };
}

export function coinsForClear(stars: 1 | 2 | 3, isFirstClear: boolean): number {
  let coins = COIN_RATES.levelClearBase;
  if (stars >= 1) coins += COIN_RATES.star1Bonus;
  if (stars >= 2) coins += COIN_RATES.star2Bonus;
  if (stars >= 3) coins += COIN_RATES.star3Bonus;
  if (isFirstClear) coins += COIN_RATES.firstClearBonus;
  return coins;
}
