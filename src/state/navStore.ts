import { create } from 'zustand';

export type Screen = 'home' | 'game' | 'shop' | 'settings';

interface NavState {
  screen: Screen;
  activeLevel: number;
  goHome: () => void;
  goToLevel: (level: number) => void;
  goToShop: () => void;
  goToSettings: () => void;
}

export const useNavStore = create<NavState>((set) => ({
  screen: 'home',
  activeLevel: 1,
  goHome: () => set({ screen: 'home' }),
  goToLevel: (level) => set({ screen: 'game', activeLevel: level }),
  goToShop: () => set({ screen: 'shop' }),
  goToSettings: () => set({ screen: 'settings' }),
}));
