import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { BoardShape } from '../engine/types';
import { BOOSTER_COSTS, DAILY_FREE_BOOSTERS, type BoosterId } from '../economy/constants';
import { getTheme, DEFAULT_THEME_ID } from '../themes/themeDefs';
import { getShape, DEFAULT_SHAPE_ID } from '../themes/shapeDefs';
import { getSoundPack, DEFAULT_SOUND_PACK, type SoundPackId } from '../sound/soundPackDefs';
import { INITIAL_STREAK_STATE, applyDailyVisit, claimChestMilestone } from '../daily/streaks';
import { spinWheel, spinsAllowedToday } from '../daily/spinWheel';
import type { SpinPrize } from '../daily/types';
import { todayISO } from '../daily/dateUtils';
import { LEVEL_MILESTONES, TOTAL_LEVELS } from '../levels/levelConfig';
import type { LevelProgress, PlayerState } from './types';

type BoosterSource = 'free' | 'stock' | 'coins' | 'insufficient';

interface PlayerActions {
  earnCoins: (amount: number) => void;
  purchaseTheme: (id: string) => boolean;
  purchaseShape: (id: BoardShape) => boolean;
  purchaseSoundPack: (id: SoundPackId) => boolean;
  selectTheme: (id: string) => void;
  selectShape: (id: BoardShape) => void;
  selectSoundPack: (id: SoundPackId) => void;
  recordLevelResult: (level: number, stars: 0 | 1 | 2 | 3, score: number) => { isFirstClear: boolean; milestonesUnlocked: typeof LEVEL_MILESTONES };
  consumeBooster: (id: BoosterId) => BoosterSource;
  addBoosterStock: (id: BoosterId, amount: number) => void;
  visitToday: () => ReturnType<typeof applyDailyVisit>;
  claimStreakChestMilestone: (milestone: number) => boolean;
  spinToday: () => SpinPrize | null;
  spinsRemainingToday: () => number;
  purchaseStreakShield: () => boolean;
  updateSettings: (partial: Partial<PlayerState['settings']>) => void;
  resetProgress: () => void;
}

const initialState: PlayerState = {
  coins: 0,
  ownedThemes: [DEFAULT_THEME_ID],
  ownedShapes: [DEFAULT_SHAPE_ID],
  ownedSoundPacks: [DEFAULT_SOUND_PACK],
  selectedTheme: DEFAULT_THEME_ID,
  selectedShape: DEFAULT_SHAPE_ID,
  selectedSoundPack: DEFAULT_SOUND_PACK,
  bonusStarTokens: 0,
  themeFragments: 0,
  boosterStock: { hint: 0, bomb: 0, undo: 0, extraRowAdd: 0 },
  dailyFreeBoosterUsage: { date: '', hint: 0, undo: 0 },
  levels: {},
  highestLevelUnlocked: 1,
  milestonesSeen: [],
  streak: INITIAL_STREAK_STATE,
  settings: { musicOn: true, sfxOn: true, musicVolume: 0.6, sfxVolume: 0.8, vibrationOn: true },
};

function freshDailyUsage(date: string) {
  return { date, hint: 0, undo: 0 };
}

export const usePlayerStore = create<PlayerState & PlayerActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      earnCoins: (amount) => set((s) => ({ coins: s.coins + amount })),

      purchaseTheme: (id) => {
        const theme = getTheme(id);
        const s = get();
        if (theme.cost === null || theme.exclusive) return false;
        if (s.ownedThemes.includes(id)) return false;
        if (theme.unlockLevel && s.highestLevelUnlocked < theme.unlockLevel) return false;
        if (s.coins < theme.cost) return false;
        set({ coins: s.coins - theme.cost, ownedThemes: [...s.ownedThemes, id] });
        return true;
      },

      purchaseShape: (id) => {
        const shape = getShape(id);
        const s = get();
        if (shape.cost === null) return false;
        if (s.ownedShapes.includes(id)) return false;
        if (shape.unlockLevel && s.highestLevelUnlocked < shape.unlockLevel) return false;
        if (s.coins < shape.cost) return false;
        set({ coins: s.coins - shape.cost, ownedShapes: [...s.ownedShapes, id] });
        return true;
      },

      purchaseSoundPack: (id) => {
        const pack = getSoundPack(id);
        const s = get();
        if (pack.cost === null) return false;
        if (s.ownedSoundPacks.includes(id)) return false;
        if (pack.unlockLevel && s.highestLevelUnlocked < pack.unlockLevel) return false;
        if (s.coins < pack.cost) return false;
        set({ coins: s.coins - pack.cost, ownedSoundPacks: [...s.ownedSoundPacks, id] });
        return true;
      },

      selectTheme: (id) => {
        if (get().ownedThemes.includes(id)) set({ selectedTheme: id });
      },
      selectShape: (id) => {
        if (get().ownedShapes.includes(id)) set({ selectedShape: id });
      },
      selectSoundPack: (id) => {
        if (get().ownedSoundPacks.includes(id)) set({ selectedSoundPack: id });
      },

      recordLevelResult: (level, stars, score) => {
        const s = get();
        const existing: LevelProgress | undefined = s.levels[level];
        const isFirstClear = !existing?.cleared;
        const merged: LevelProgress = {
          stars: Math.max(existing?.stars ?? 0, stars) as 0 | 1 | 2 | 3,
          bestScore: Math.max(existing?.bestScore ?? 0, score),
          cleared: true,
        };

        const milestonesUnlocked = LEVEL_MILESTONES.filter((m) => m.level === level);
        const newThemes: string[] = [];
        const newShapes: BoardShape[] = [];
        const newSoundPacks: SoundPackId[] = [];
        for (const m of milestonesUnlocked) {
          if (m.unlock.type === 'theme' && getTheme(m.unlock.id).exclusive) newThemes.push(m.unlock.id);
          if (m.unlock.type === 'shape') newShapes.push(m.unlock.id);
          if (m.unlock.type === 'soundPack') newSoundPacks.push(m.unlock.id);
        }

        set({
          levels: { ...s.levels, [level]: merged },
          highestLevelUnlocked: Math.max(s.highestLevelUnlocked, Math.min(level + 1, TOTAL_LEVELS)),
          ownedThemes: newThemes.length ? [...new Set([...s.ownedThemes, ...newThemes])] : s.ownedThemes,
          ownedShapes: newShapes.length ? [...new Set([...s.ownedShapes, ...newShapes])] : s.ownedShapes,
          ownedSoundPacks: newSoundPacks.length ? [...new Set([...s.ownedSoundPacks, ...newSoundPacks])] : s.ownedSoundPacks,
          milestonesSeen: milestonesUnlocked.length ? [...new Set([...s.milestonesSeen, level])] : s.milestonesSeen,
        });

        return { isFirstClear, milestonesUnlocked };
      },

      consumeBooster: (id) => {
        const s = get();
        const today = todayISO();
        const usage = s.dailyFreeBoosterUsage.date === today ? s.dailyFreeBoosterUsage : freshDailyUsage(today);
        const freeAllowance = DAILY_FREE_BOOSTERS[id] ?? 0;
        const freeUsed = id === 'hint' ? usage.hint : id === 'undo' ? usage.undo : 0;

        if (freeAllowance > freeUsed) {
          const nextUsage = { ...usage, [id === 'hint' ? 'hint' : 'undo']: freeUsed + 1 };
          set({ dailyFreeBoosterUsage: nextUsage });
          return 'free';
        }
        if (s.boosterStock[id] > 0) {
          set({ boosterStock: { ...s.boosterStock, [id]: s.boosterStock[id] - 1 } });
          return 'stock';
        }
        const cost = BOOSTER_COSTS[id];
        if (s.coins >= cost) {
          set({ coins: s.coins - cost });
          return 'coins';
        }
        return 'insufficient';
      },

      addBoosterStock: (id, amount) => set((s) => ({ boosterStock: { ...s.boosterStock, [id]: s.boosterStock[id] + amount } })),

      visitToday: () => {
        const s = get();
        const outcome = applyDailyVisit(s.streak);
        set({ streak: outcome.state });
        return outcome;
      },

      claimStreakChestMilestone: (milestone) => {
        const s = get();
        const result = claimChestMilestone(s.streak, milestone);
        if (!result) return false;
        const { state: nextStreak, reward } = result;
        const nextStock = { ...s.boosterStock };
        if (reward.boosters) {
          for (const [id, amount] of Object.entries(reward.boosters) as Array<[BoosterId, number]>) {
            nextStock[id] += amount;
          }
        }
        set({
          streak: nextStreak,
          coins: s.coins + reward.coins,
          boosterStock: nextStock,
          themeFragments: s.themeFragments + (reward.themeFragment ? 1 : 0),
          ownedThemes: reward.exclusiveThemeId ? [...new Set([...s.ownedThemes, reward.exclusiveThemeId])] : s.ownedThemes,
        });
        return true;
      },

      spinToday: () => {
        const s = get();
        const today = todayISO();
        const spinsUsedToday = s.streak.lastSpinDateISO === today ? s.streak.spinsToday : 0;
        const bonusSlotUnlocked = s.milestonesSeen.includes(80);
        const allowed = spinsAllowedToday(s.streak, bonusSlotUnlocked);
        if (spinsUsedToday >= allowed) return null;

        const prize = spinWheel();
        const nextStock = { ...s.boosterStock };
        if (prize.type === 'booster' && prize.boosterId) nextStock[prize.boosterId] += prize.amount;

        set({
          coins: prize.type === 'coins' ? s.coins + prize.amount : s.coins,
          boosterStock: nextStock,
          themeFragments: prize.type === 'themeFragment' ? s.themeFragments + prize.amount : s.themeFragments,
          bonusStarTokens: prize.type === 'bonusStars' ? s.bonusStarTokens + prize.amount : s.bonusStarTokens,
          streak: { ...s.streak, lastSpinDateISO: today, spinsToday: spinsUsedToday + 1 },
        });
        return prize;
      },

      spinsRemainingToday: () => {
        const s = get();
        const today = todayISO();
        const spinsUsedToday = s.streak.lastSpinDateISO === today ? s.streak.spinsToday : 0;
        const bonusSlotUnlocked = s.milestonesSeen.includes(80);
        return Math.max(0, spinsAllowedToday(s.streak, bonusSlotUnlocked) - spinsUsedToday);
      },

      purchaseStreakShield: () => {
        const s = get();
        if (s.streak.streakShieldOwned) return false;
        const cost = 1200;
        if (s.coins < cost) return false;
        set({ coins: s.coins - cost, streak: { ...s.streak, streakShieldOwned: true } });
        return true;
      },

      updateSettings: (partial) => set((s) => ({ settings: { ...s.settings, ...partial } })),

      resetProgress: () => set(initialState),
    }),
    { name: 'misty-match-player' },
  ),
);
