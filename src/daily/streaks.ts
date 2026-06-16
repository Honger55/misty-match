import { todayISO, daysBetweenISO } from './dateUtils';
import { STREAK_CHEST_MILESTONES, type ChestReward, type StreakState } from './types';

export const INITIAL_STREAK_STATE: StreakState = {
  currentStreak: 0,
  longestStreak: 0,
  lastPlayedDateISO: null,
  streakShieldOwned: false,
  streakShieldAvailable: true,
  claimedChestMilestones: [],
  lastSpinDateISO: null,
  spinsToday: 0,
};

export const CHEST_REWARDS: Record<number, ChestReward> = {
  3: { coins: 100, boosters: { hint: 1 } },
  7: { coins: 300, boosters: { hint: 1, bomb: 1 }, themeFragment: true },
  14: { coins: 600, boosters: { bomb: 2, extraRowAdd: 2 } },
  30: { coins: 1000, exclusiveThemeId: 'streak-legend' },
};

export interface DailyVisitOutcome {
  state: StreakState;
  streakBroken: boolean;
  shieldConsumed: boolean;
  alreadyVisitedToday: boolean;
}

/** Call once per session/app-open to roll the streak forward for "today". */
export function applyDailyVisit(state: StreakState, today: string = todayISO()): DailyVisitOutcome {
  if (state.lastPlayedDateISO === today) {
    return { state, streakBroken: false, shieldConsumed: false, alreadyVisitedToday: true };
  }

  if (state.lastPlayedDateISO === null) {
    return {
      state: { ...state, currentStreak: 1, longestStreak: Math.max(1, state.longestStreak), lastPlayedDateISO: today },
      streakBroken: false,
      shieldConsumed: false,
      alreadyVisitedToday: false,
    };
  }

  const diff = daysBetweenISO(state.lastPlayedDateISO, today);

  if (diff === 1) {
    const currentStreak = state.currentStreak + 1;
    return {
      state: { ...state, currentStreak, longestStreak: Math.max(currentStreak, state.longestStreak), lastPlayedDateISO: today },
      streakBroken: false,
      shieldConsumed: false,
      alreadyVisitedToday: false,
    };
  }

  // A gap of more than one day breaks the streak unless a shield absorbs it.
  if (state.streakShieldOwned) {
    const currentStreak = state.currentStreak + 1;
    return {
      state: {
        ...state,
        currentStreak,
        longestStreak: Math.max(currentStreak, state.longestStreak),
        lastPlayedDateISO: today,
        streakShieldOwned: false,
      },
      streakBroken: false,
      shieldConsumed: true,
      alreadyVisitedToday: false,
    };
  }

  return {
    state: { ...state, currentStreak: 1, lastPlayedDateISO: today },
    streakBroken: true,
    shieldConsumed: false,
    alreadyVisitedToday: false,
  };
}

export function pendingChestMilestones(state: StreakState): number[] {
  return STREAK_CHEST_MILESTONES.filter(
    (m) => state.currentStreak >= m && !state.claimedChestMilestones.includes(m),
  );
}

export function claimChestMilestone(state: StreakState, milestone: number): { state: StreakState; reward: ChestReward } | null {
  if (!pendingChestMilestones(state).includes(milestone)) return null;
  const reward = CHEST_REWARDS[milestone];
  if (!reward) return null;
  return {
    state: { ...state, claimedChestMilestones: [...state.claimedChestMilestones, milestone] },
    reward,
  };
}
