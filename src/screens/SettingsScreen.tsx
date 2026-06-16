import { usePlayerStore } from '../state/playerStore';
import { useNavStore } from '../state/navStore';
import { THEMES } from '../themes/themeDefs';
import { SHAPES } from '../themes/shapeDefs';

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button className={`toggle${on ? ' on' : ''}`} onClick={onToggle} aria-pressed={on} aria-label="Toggle">
      <span className="knob" />
    </button>
  );
}

export function SettingsScreen() {
  const settings = usePlayerStore((s) => s.settings);
  const updateSettings = usePlayerStore((s) => s.updateSettings);
  const ownedThemes = usePlayerStore((s) => s.ownedThemes);
  const ownedShapes = usePlayerStore((s) => s.ownedShapes);
  const selectedTheme = usePlayerStore((s) => s.selectedTheme);
  const selectedShape = usePlayerStore((s) => s.selectedShape);
  const selectTheme = usePlayerStore((s) => s.selectTheme);
  const selectShape = usePlayerStore((s) => s.selectShape);
  const goHome = useNavStore((s) => s.goHome);

  const availableThemes = THEMES.filter((t) => ownedThemes.includes(t.id));
  const availableShapes = SHAPES.filter((sh) => ownedShapes.includes(sh.id));

  return (
    <div className="home-screen">
      <div className="screen-header">
        <button className="icon-btn" onClick={goHome} aria-label="Back">
          ⬅️
        </button>
        <h1>Settings</h1>
      </div>

      <div className="section">
        <h3>Sound</h3>
        <div className="setting-row">
          <span>Music</span>
          <Toggle on={settings.musicOn} onToggle={() => updateSettings({ musicOn: !settings.musicOn })} />
        </div>
        <div className="setting-row">
          <span>Music Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.musicVolume}
            onChange={(e) => updateSettings({ musicVolume: Number(e.target.value) })}
          />
        </div>
        <div className="setting-row">
          <span>Sound Effects</span>
          <Toggle on={settings.sfxOn} onToggle={() => updateSettings({ sfxOn: !settings.sfxOn })} />
        </div>
        <div className="setting-row">
          <span>SFX Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.sfxVolume}
            onChange={(e) => updateSettings({ sfxVolume: Number(e.target.value) })}
          />
        </div>
        <div className="setting-row">
          <span>Vibration</span>
          <Toggle on={settings.vibrationOn} onToggle={() => updateSettings({ vibrationOn: !settings.vibrationOn })} />
        </div>
      </div>

      <div className="section">
        <h3>Theme</h3>
        <div className="shop-grid">
          {availableThemes.map((t) => (
            <div key={t.id} className={`shop-item${selectedTheme === t.id ? ' selected' : ''}`}>
              <div className="swatch" style={{ background: t.palette.cellBg, borderColor: t.palette.cellBorder }} />
              <strong>{t.name}</strong>
              <button onClick={() => selectTheme(t.id)} disabled={selectedTheme === t.id}>
                {selectedTheme === t.id ? 'Selected' : 'Select'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h3>Board Shape</h3>
        <div className="shop-grid">
          {availableShapes.map((sh) => (
            <div key={sh.id} className={`shop-item${selectedShape === sh.id ? ' selected' : ''}`}>
              <strong>{sh.name}</strong>
              <button onClick={() => selectShape(sh.id)} disabled={selectedShape === sh.id}>
                {selectedShape === sh.id ? 'Selected' : 'Select'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
