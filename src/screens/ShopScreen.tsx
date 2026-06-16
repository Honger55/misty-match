import { useState } from 'react';
import { usePlayerStore } from '../state/playerStore';
import { useNavStore } from '../state/navStore';
import { THEMES } from '../themes/themeDefs';
import { SHAPES } from '../themes/shapeDefs';
import { SOUND_PACKS } from '../sound/soundPackDefs';
import { STREAK_SHIELD_COST } from '../economy/constants';

type Tab = 'themes' | 'shapes' | 'sounds' | 'shield';

export function ShopScreen() {
  const goHome = useNavStore((s) => s.goHome);
  const [tab, setTab] = useState<Tab>('themes');

  const coins = usePlayerStore((s) => s.coins);
  const highestLevelUnlocked = usePlayerStore((s) => s.highestLevelUnlocked);
  const ownedThemes = usePlayerStore((s) => s.ownedThemes);
  const ownedShapes = usePlayerStore((s) => s.ownedShapes);
  const ownedSoundPacks = usePlayerStore((s) => s.ownedSoundPacks);
  const streak = usePlayerStore((s) => s.streak);
  const purchaseTheme = usePlayerStore((s) => s.purchaseTheme);
  const purchaseShape = usePlayerStore((s) => s.purchaseShape);
  const purchaseSoundPack = usePlayerStore((s) => s.purchaseSoundPack);
  const purchaseStreakShield = usePlayerStore((s) => s.purchaseStreakShield);

  return (
    <div className="home-screen">
      <div className="screen-header">
        <button className="icon-btn" onClick={goHome} aria-label="Back">
          ⬅️
        </button>
        <h1>Shop</h1>
        <div className="pill">🪙 {coins}</div>
      </div>

      <div className="tabs">
        <button className={`tab${tab === 'themes' ? ' active' : ''}`} onClick={() => setTab('themes')}>
          Themes
        </button>
        <button className={`tab${tab === 'shapes' ? ' active' : ''}`} onClick={() => setTab('shapes')}>
          Shapes
        </button>
        <button className={`tab${tab === 'sounds' ? ' active' : ''}`} onClick={() => setTab('sounds')}>
          Sounds
        </button>
        <button className={`tab${tab === 'shield' ? ' active' : ''}`} onClick={() => setTab('shield')}>
          Shield
        </button>
      </div>

      {tab === 'themes' && (
        <div className="section">
          <div className="shop-grid">
            {THEMES.filter((t) => !t.exclusive).map((t) => {
              const owned = ownedThemes.includes(t.id);
              const lockedByLevel = t.unlockLevel !== null && highestLevelUnlocked < t.unlockLevel;
              const canAfford = t.cost !== null && coins >= t.cost;
              return (
                <div key={t.id} className="shop-item">
                  <div className="swatch" style={{ background: t.palette.cellBg, borderColor: t.palette.cellBorder }} />
                  <strong>{t.name}</strong>
                  <span>{t.description}</span>
                  {lockedByLevel ? (
                    <button disabled>🔒 Level {t.unlockLevel}</button>
                  ) : owned ? (
                    <button disabled>Owned</button>
                  ) : (
                    <button onClick={() => purchaseTheme(t.id)} disabled={!canAfford}>
                      {t.cost} 🪙
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'shapes' && (
        <div className="section">
          <div className="shop-grid">
            {SHAPES.map((sh) => {
              const owned = ownedShapes.includes(sh.id);
              const lockedByLevel = sh.unlockLevel !== null && highestLevelUnlocked < sh.unlockLevel;
              const canAfford = sh.cost !== null && coins >= sh.cost;
              return (
                <div key={sh.id} className="shop-item">
                  <strong>{sh.name}</strong>
                  {lockedByLevel ? (
                    <button disabled>🔒 Level {sh.unlockLevel}</button>
                  ) : owned ? (
                    <button disabled>Owned</button>
                  ) : (
                    <button onClick={() => purchaseShape(sh.id)} disabled={!canAfford}>
                      {sh.cost} 🪙
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'sounds' && (
        <div className="section">
          <div className="shop-grid">
            {SOUND_PACKS.map((p) => {
              const owned = ownedSoundPacks.includes(p.id);
              const lockedByLevel = p.unlockLevel !== null && highestLevelUnlocked < p.unlockLevel;
              const canAfford = p.cost !== null && coins >= p.cost;
              return (
                <div key={p.id} className="shop-item">
                  <strong>{p.name}</strong>
                  <span>{p.description}</span>
                  {lockedByLevel ? (
                    <button disabled>🔒 Level {p.unlockLevel}</button>
                  ) : owned ? (
                    <button disabled>Owned</button>
                  ) : (
                    <button onClick={() => purchaseSoundPack(p.id)} disabled={!canAfford}>
                      {p.cost} 🪙
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'shield' && (
        <div className="section">
          <div className="shop-item">
            <strong>Streak Shield</strong>
            <span>Protects your streak once if you miss a day. One-time purchase, refundable after use.</span>
            {streak.streakShieldOwned ? (
              <button disabled>Active</button>
            ) : (
              <button onClick={() => purchaseStreakShield()} disabled={coins < STREAK_SHIELD_COST}>
                {STREAK_SHIELD_COST} 🪙
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
