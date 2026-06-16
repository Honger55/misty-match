import { useState } from 'react';
import { usePlayerStore } from '../state/playerStore';
import { useNavStore } from '../state/navStore';
import { TOTAL_LEVELS } from '../levels/levelConfig';
import { pendingChestMilestones, CHEST_REWARDS } from '../daily/streaks';
import { SpinWheelModal } from '../components/SpinWheelModal';
import { ChestModal } from '../components/ChestModal';
import { CoinFloat } from '../components/CoinFloat';

const LEVELS = Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1);

export function HomeScreen() {
  const coins = usePlayerStore((s) => s.coins);
  const streak = usePlayerStore((s) => s.streak);
  const levels = usePlayerStore((s) => s.levels);
  const highestLevelUnlocked = usePlayerStore((s) => s.highestLevelUnlocked);
  const spinsRemainingToday = usePlayerStore((s) => s.spinsRemainingToday);
  const spinToday = usePlayerStore((s) => s.spinToday);
  const claimStreakChestMilestone = usePlayerStore((s) => s.claimStreakChestMilestone);

  const goToLevel = useNavStore((s) => s.goToLevel);
  const goToShop = useNavStore((s) => s.goToShop);
  const goToSettings = useNavStore((s) => s.goToSettings);

  const [modal, setModal] = useState<'spin' | 'chest' | null>(null);

  const pendingChests = pendingChestMilestones(streak);
  const nextChest = pendingChests[0];

  return (
    <div className="home-screen">
      <div className="hud">
        <div className="pill">🪙 {coins}</div>
        <div className="pill">🔥 {streak.currentStreak} day streak</div>
        <button className="icon-btn" onClick={goToSettings} aria-label="Settings">
          ⚙️
        </button>
      </div>

      <div className="home-actions">
        <button className="action-card" onClick={() => setModal('spin')}>
          <span style={{ fontSize: 24 }}>🎡</span>
          Daily Spin
          <span>{spinsRemainingToday()} left</span>
        </button>
        <button className="action-card" onClick={goToShop}>
          <span style={{ fontSize: 24 }}>🛍️</span>
          Shop
        </button>
        {nextChest !== undefined && (
          <button className="action-card" onClick={() => setModal('chest')}>
            <span style={{ fontSize: 24 }}>🎁</span>
            {nextChest}-Day Chest
          </button>
        )}
      </div>

      <div className="level-grid">
        {LEVELS.map((lvl) => {
          const locked = lvl > highestLevelUnlocked;
          const current = lvl === highestLevelUnlocked;
          const stars = levels[lvl]?.stars ?? 0;
          return (
            <button
              key={lvl}
              className={`level-tile${locked ? ' locked' : ''}${current ? ' current' : ''}`}
              disabled={locked}
              onClick={() => goToLevel(lvl)}
            >
              <span>{lvl}</span>
              {!locked && <span className="stars">{stars > 0 ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : ''}</span>}
              {locked && <span className="stars">🔒</span>}
            </button>
          );
        })}
      </div>

      <CoinFloat />

      {modal === 'spin' && (
        <SpinWheelModal spinsRemaining={spinsRemainingToday()} onSpin={() => spinToday()} onClose={() => setModal(null)} />
      )}

      {modal === 'chest' && nextChest !== undefined && (
        <ChestModal
          milestone={nextChest}
          reward={CHEST_REWARDS[nextChest]}
          onClaim={() => {
            claimStreakChestMilestone(nextChest);
            setModal(null);
          }}
        />
      )}
    </div>
  );
}
