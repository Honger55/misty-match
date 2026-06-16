import type { LevelMilestone } from '../levels/levelConfig';

interface LevelCompleteModalProps {
  stars: 0 | 1 | 2 | 3;
  score: number;
  coins: number;
  isFirstClear: boolean;
  milestones: LevelMilestone[];
  hasNextLevel: boolean;
  onNextLevel: () => void;
  onHome: () => void;
}

function starString(stars: number): string {
  return '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
}

export function LevelCompleteModal({ stars, score, coins, isFirstClear, milestones, hasNextLevel, onNextLevel, onHome }: LevelCompleteModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Level Complete!</h2>
        <div className="modal-stars">{starString(stars)}</div>
        <p>
          Score: {score}
          <br />
          🪙 +{coins} coins{isFirstClear ? ' (first clear bonus!)' : ''}
        </p>
        {milestones.length > 0 && (
          <p>
            {milestones.map((m) => (
              <span key={m.level + m.description}>
                🎁 {m.description}
                <br />
              </span>
            ))}
          </p>
        )}
        <div className="modal-actions">
          <button className="btn secondary" onClick={onHome}>
            Home
          </button>
          {hasNextLevel && (
            <button className="btn" onClick={onNextLevel}>
              Next Level
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
