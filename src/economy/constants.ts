export const COIN_RATES = {
  levelClearBase: 50,
  star1Bonus: 10,
  star2Bonus: 25,
  star3Bonus: 50,
  firstClearBonus: 75,
  dailySpinMin: 25,
  dailySpinMax: 200,
  streak7Chest: 300,
  streak30Chest: 1000,
} as const;

export const BOOSTER_COSTS = {
  hint: 30,
  bomb: 75,
  undo: 20,
  extraRowAdd: 40,
} as const;

export type BoosterId = keyof typeof BOOSTER_COSTS;

export const DAILY_FREE_BOOSTERS: Partial<Record<BoosterId, number>> = {
  hint: 1,
  undo: 1,
};

export const STREAK_SHIELD_COST = 1200;

export interface ShopThemeListing {
  id: string;
  cost: number;
}

export const THEME_COSTS: Record<string, number> = {
  'dark-gothic': 1000,
  'neon-arcade': 800,
  'ocean-deep': 1200,
  space: 1200,
  'enchanted-forest': 1000,
  'retro-wood': 500,
  candy: 600,
  volcanic: 1300,
  'midnight-frost': 1500,
  // 'misty-legendary' is level-100 exclusive and cannot be purchased.
};

export const SHAPE_COSTS: Record<string, number> = {
  diamond: 800,
  cross: 1200,
  hourglass: 1600,
  hexagon: 2000,
};

export const SOUND_PACK_COSTS: Record<string, number> = {
  gothic: 600,
  retro: 400,
  nature: 800,
};
