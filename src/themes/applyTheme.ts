import { getTheme, type ThemePalette } from './themeDefs';

const VAR_MAP: Record<keyof ThemePalette, string> = {
  bg: '--mm-bg',
  boardBg: '--mm-board-bg',
  cellBg: '--mm-cell-bg',
  cellBorder: '--mm-cell-border',
  cellText: '--mm-cell-text',
  accent: '--mm-accent',
  accent2: '--mm-accent-2',
  glow: '--mm-glow',
  particle: '--mm-particle',
  font: '--mm-font',
};

export function applyThemeToDocument(themeId: string): void {
  const theme = getTheme(themeId);
  const root = document.documentElement;
  for (const [key, cssVar] of Object.entries(VAR_MAP) as Array<[keyof ThemePalette, string]>) {
    root.style.setProperty(cssVar, theme.palette[key]);
  }
  root.dataset.theme = theme.id;
}
