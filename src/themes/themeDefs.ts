import { THEME_COSTS } from '../economy/constants';

export interface ThemePalette {
  bg: string;
  boardBg: string;
  cellBg: string;
  cellBorder: string;
  cellText: string;
  accent: string;
  accent2: string;
  glow: string;
  particle: string;
  font: string;
}

export interface ThemeDefinition {
  id: string;
  name: string;
  description: string;
  palette: ThemePalette;
  cost: number | null; // null = free or not purchasable
  unlockLevel: number | null; // must reach this level before it can be bought/granted
  exclusive: boolean; // true = cannot be purchased, auto-granted at unlockLevel
}

export const DEFAULT_THEME_ID = 'default-bold';

export const THEMES: ThemeDefinition[] = [
  {
    id: DEFAULT_THEME_ID,
    name: 'Misty Bold',
    description: 'Bright colors, chunky numbers, full personality.',
    cost: null,
    unlockLevel: null,
    exclusive: false,
    palette: {
      bg: '#1a1033',
      boardBg: '#2b1856',
      cellBg: '#ff5da2',
      cellBorder: '#ffd23f',
      cellText: '#1a1033',
      accent: '#ffd23f',
      accent2: '#36e2c4',
      glow: '#ff5da2',
      particle: '#ffd23f',
      font: "'Baloo 2', system-ui, sans-serif",
    },
  },
  {
    id: 'dark-gothic',
    name: 'Dark Gothic',
    description: 'Deep blacks, blood red accents, stone textures.',
    cost: THEME_COSTS['dark-gothic'],
    unlockLevel: 20,
    exclusive: false,
    palette: {
      bg: '#0b0b0d',
      boardBg: '#1c1316',
      cellBg: '#3a1418',
      cellBorder: '#7a1620',
      cellText: '#e8d8c8',
      accent: '#b3122a',
      accent2: '#6b6359',
      glow: '#b3122a',
      particle: '#e8d8c8',
      font: "'Cinzel', serif",
    },
  },
  {
    id: 'neon-arcade',
    name: 'Neon Arcade',
    description: 'Bright neons on black, retro grid.',
    cost: THEME_COSTS['neon-arcade'],
    unlockLevel: null,
    exclusive: false,
    palette: {
      bg: '#06010f',
      boardBg: '#0d0322',
      cellBg: '#160a33',
      cellBorder: '#ff00e5',
      cellText: '#00f7ff',
      accent: '#ff00e5',
      accent2: '#00f7ff',
      glow: '#00f7ff',
      particle: '#ff00e5',
      font: "'Orbitron', system-ui, sans-serif",
    },
  },
  {
    id: 'ocean-deep',
    name: 'Ocean Deep',
    description: 'Blues, teals, bioluminescent glow.',
    cost: THEME_COSTS['ocean-deep'],
    unlockLevel: 60,
    exclusive: false,
    palette: {
      bg: '#021024',
      boardBg: '#042a3d',
      cellBg: '#0a4f5e',
      cellBorder: '#36e2c4',
      cellText: '#dffaf6',
      accent: '#36e2c4',
      accent2: '#1f7a8c',
      glow: '#36e2c4',
      particle: '#dffaf6',
      font: "system-ui, sans-serif",
    },
  },
  {
    id: 'space',
    name: 'Space',
    description: 'Dark navy, stars, cosmic purples.',
    cost: THEME_COSTS.space,
    unlockLevel: 80,
    exclusive: false,
    palette: {
      bg: '#03020a',
      boardBg: '#0f0a2e',
      cellBg: '#1d1450',
      cellBorder: '#8b5cf6',
      cellText: '#e9e4ff',
      accent: '#8b5cf6',
      accent2: '#f472b6',
      glow: '#8b5cf6',
      particle: '#ffffff',
      font: "system-ui, sans-serif",
    },
  },
  {
    id: 'enchanted-forest',
    name: 'Enchanted Forest',
    description: 'Deep greens, gold, mystical.',
    cost: THEME_COSTS['enchanted-forest'],
    unlockLevel: 90,
    exclusive: false,
    palette: {
      bg: '#08160d',
      boardBg: '#102619',
      cellBg: '#1d3d27',
      cellBorder: '#d4af37',
      cellText: '#eaf5e7',
      accent: '#d4af37',
      accent2: '#4caf6e',
      glow: '#d4af37',
      particle: '#9ee6b8',
      font: "'Cinzel', serif",
    },
  },
  {
    id: 'retro-wood',
    name: 'Retro Wood',
    description: 'Warm browns, vintage feel.',
    cost: THEME_COSTS['retro-wood'],
    unlockLevel: null,
    exclusive: false,
    palette: {
      bg: '#2b1d12',
      boardBg: '#3c2a18',
      cellBg: '#6b4423',
      cellBorder: '#d2a05a',
      cellText: '#fbeedb',
      accent: '#d2a05a',
      accent2: '#8a5a32',
      glow: '#d2a05a',
      particle: '#fbeedb',
      font: "'Georgia', serif",
    },
  },
  {
    id: 'candy',
    name: 'Candy',
    description: 'Pinks, pastels, playful.',
    cost: THEME_COSTS.candy,
    unlockLevel: null,
    exclusive: false,
    palette: {
      bg: '#fff0f6',
      boardBg: '#ffd6e8',
      cellBg: '#ff9ecb',
      cellBorder: '#ffffff',
      cellText: '#5a2140',
      accent: '#ff5da2',
      accent2: '#a6e3ff',
      glow: '#ff9ecb',
      particle: '#ffffff',
      font: "'Baloo 2', system-ui, sans-serif",
    },
  },
  {
    id: 'volcanic',
    name: 'Volcanic',
    description: 'Oranges, blacks, lava cracks.',
    cost: THEME_COSTS.volcanic,
    unlockLevel: null,
    exclusive: false,
    palette: {
      bg: '#0e0805',
      boardBg: '#1f0f08',
      cellBg: '#3a160a',
      cellBorder: '#ff6a1a',
      cellText: '#ffe3c2',
      accent: '#ff6a1a',
      accent2: '#ffb703',
      glow: '#ff6a1a',
      particle: '#ffb703',
      font: "system-ui, sans-serif",
    },
  },
  {
    id: 'midnight-frost',
    name: 'Midnight Frost',
    description: 'Dark blues, ice crystal whites.',
    cost: THEME_COSTS['midnight-frost'],
    unlockLevel: null,
    exclusive: false,
    palette: {
      bg: '#040b16',
      boardBg: '#0a1830',
      cellBg: '#13294f',
      cellBorder: '#bfe7ff',
      cellText: '#eaf6ff',
      accent: '#bfe7ff',
      accent2: '#6fb7e0',
      glow: '#bfe7ff',
      particle: '#ffffff',
      font: "system-ui, sans-serif",
    },
  },
  {
    id: 'misty-legendary',
    name: 'Misty Legendary',
    description: 'Exclusive level 100 unlock, designed around your name.',
    cost: null,
    unlockLevel: 100,
    exclusive: true,
    palette: {
      bg: '#120824',
      boardBg: '#241147',
      cellBg: '#3d1d72',
      cellBorder: '#ffd23f',
      cellText: '#fff7e0',
      accent: '#ffd23f',
      accent2: '#ff5da2',
      glow: '#ffd23f',
      particle: '#ff5da2',
      font: "'Baloo 2', system-ui, sans-serif",
    },
  },
];

export function getTheme(id: string): ThemeDefinition {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
