import type { ChestReward } from '../daily/types';

interface ChestModalProps {
  milestone: number;
  reward: ChestReward;
  onClaim: () => void;
}

export function ChestModal({ milestone, reward, onClaim }: ChestModalProps) {
  const boosterEntries = Object.entries(reward.boosters ?? {});
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="chest-glow">🎁</div>
        <h2>{milestone}-Day Streak Chest!</h2>
        <p>
          🪙 +{reward.coins} coins
          {boosterEntries.length > 0 && (
            <>
              <br />
              {boosterEntries.map(([id, amount]) => `+${amount} ${id}`).join(', ')}
            </>
          )}
          {reward.themeFragment && (
            <>
              <br />
              +1 theme fragment
            </>
          )}
          {reward.exclusiveThemeId && (
            <>
              <br />
              🎨 Exclusive theme unlocked!
            </>
          )}
        </p>
        <div className="modal-actions">
          <button className="btn" onClick={onClaim}>
            Claim
          </button>
        </div>
      </div>
    </div>
  );
}
