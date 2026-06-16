import type { BoardShape } from '../engine/types';
import type { BoosterId } from '../economy/constants';
import type { StreakState } from '../daily/types';
import type { SoundPackId } from '../sound/soundPackDefs';

export interface LevelProgress {
  stars: 0 | 1 | 2 | 3;
  bestScore: number;
  cleared: boolean;
}

export interface DailyFreeBoosterUsage {
  date: string;
  hint: number;
  undo: number;
}

export interface SettingsState {
  musicOn: boolean;
  sfxOn: boolean;
  musicVolume: number;
  sfxVolume: number;
  vibrationOn: boolean;
}

export interface PlayerState {
  coins: number;

  ownedThemes: string[];
  ownedShapes: BoardShape[];
  ownedSoundPacks: SoundPackId[];

  selectedTheme: string;
  selectedShape: BoardShape;
  selectedSoundPack: SoundPackId;

  bonusStarTokens: number;
  themeFragments: number;

  boosterStock: Record<BoosterId, number>;
  dailyFreeBoosterUsage: DailyFreeBoosterUsage;

  levels: Record<number, LevelProgress>;
  highestLevelUnlocked: number;
  milestonesSeen: number[];

  streak: StreakState;
  settings: SettingsState;
}
