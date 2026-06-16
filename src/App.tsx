import { useEffect, useRef, useState } from 'react';
import { useNavStore } from './state/navStore';
import { usePlayerStore } from './state/playerStore';
import { applyThemeToDocument } from './themes/applyTheme';
import { audioEngine } from './sound/audioEngine';
import { HomeScreen } from './screens/HomeScreen';
import { GameScreen } from './screens/GameScreen';
import { ShopScreen } from './screens/ShopScreen';
import { SettingsScreen } from './screens/SettingsScreen';

export function App() {
  const screen = useNavStore((s) => s.screen);
  const selectedTheme = usePlayerStore((s) => s.selectedTheme);
  const selectedSoundPack = usePlayerStore((s) => s.selectedSoundPack);
  const settings = usePlayerStore((s) => s.settings);
  const visitToday = usePlayerStore((s) => s.visitToday);

  const [wiping, setWiping] = useState(false);
  const isFirstThemeApply = useRef(true);

  useEffect(() => {
    visitToday();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    applyThemeToDocument(selectedTheme);
    if (isFirstThemeApply.current) {
      isFirstThemeApply.current = false;
      return;
    }
    setWiping(true);
    const timer = setTimeout(() => setWiping(false), 650);
    return () => clearTimeout(timer);
  }, [selectedTheme]);

  useEffect(() => {
    audioEngine.setPack(selectedSoundPack);
  }, [selectedSoundPack]);

  useEffect(() => {
    audioEngine.setMusicEnabled(settings.musicOn);
    audioEngine.setSfxEnabled(settings.sfxOn);
    audioEngine.setMusicVolume(settings.musicVolume);
    audioEngine.setSfxVolume(settings.sfxVolume);
  }, [settings.musicOn, settings.sfxOn, settings.musicVolume, settings.sfxVolume]);

  return (
    <div className="app-shell">
      {wiping && <div className="theme-wipe" />}
      {screen === 'home' && <HomeScreen />}
      {screen === 'game' && <GameScreen />}
      {screen === 'shop' && <ShopScreen />}
      {screen === 'settings' && <SettingsScreen />}
    </div>
  );
}
