import { usePlayerStore } from '../state/playerStore';

interface GameHUDProps {
  level: number;
  timeRemainingSeconds: number | null;
  onHome: () => void;
  onRestart: () => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function GameHUD({ level, timeRemainingSeconds, onHome, onRestart }: GameHUDProps) {
  const coins = usePlayerStore((s) => s.coins);

  return (
    <div className="hud">
      <button className="icon-btn" onClick={onHome} aria-label="Home">
        🏠
      </button>
      <div className="pill">Level {level}</div>
      {timeRemainingSeconds !== null && (
        <div className="pill" style={timeRemainingSeconds <= 10 ? { color: '#ff5d5d' } : undefined}>
          ⏱ {formatTime(timeRemainingSeconds)}
        </div>
      )}
      <div className="pill">🪙 {coins}</div>
      <button className="icon-btn" onClick={onRestart} aria-label="Restart">
        🔄
      </button>
    </div>
  );
}
