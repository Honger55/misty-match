export type SpinPrizeType = 'coins' | 'booster' | 'themeFragment' | 'bonusStars';

export interface SpinPrize {
  type: SpinPrizeType;
  amount: number;
  boosterId?: 'hint' | 'bomb' | 'undo' | 'extraRowAdd';
  label: string;
}

export interface ChestReward {
  coins: number;
  boosters?: Partial<Record<'hint' | 'bomb' | 'undo' | 'extraRowAdd', number>>;
  themeFragment?: boolean;
  exclusiveThemeId?: string;
}

export interface StreakState {
  currentStreak: number;
  longestStreak: number;
  lastPlayedDateISO: string | null; // yyyy-mm-dd, local date of last counted day
  streakShieldOwned: boolean;
  streakShieldAvailable: boolean; // consumed on use, re-purchasable
  claimedChestMilestones: number[]; // streak-day milestones already claimed (3,7,14,30,...)
  lastSpinDateISO: string | null;
  spinsToday: number;
}

export const STREAK_CHEST_MILESTONES = [3, 7, 14, 30] as const;
