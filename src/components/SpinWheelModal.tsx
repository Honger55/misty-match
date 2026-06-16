import { useState } from 'react';
import type { SpinPrize } from '../daily/types';

interface SpinWheelModalProps {
  spinsRemaining: number;
  onSpin: () => SpinPrize | null;
  onClose: () => void;
}

const SEGMENT_COUNT = 12;
const SEGMENT_DEGREES = 360 / SEGMENT_COUNT;

export function SpinWheelModal({ spinsRemaining, onSpin, onClose }: SpinWheelModalProps) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<SpinPrize | null>(null);

  function handleSpin() {
    if (spinning || spinsRemaining <= 0) return;
    const prize = onSpin();
    if (!prize) return;
    setResult(null);
    setSpinning(true);
    const landingSegment = Math.floor(Math.random() * SEGMENT_COUNT);
    const extraSpins = 4;
    const targetRotation = rotation + extraSpins * 360 + landingSegment * SEGMENT_DEGREES;
    setRotation(targetRotation);
    setTimeout(() => {
      setSpinning(false);
      setResult(prize);
    }, 2200);
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Daily Spin</h2>
        <div className="wheel-wrap">
          <div className="wheel-pointer" />
          <div className="wheel" style={{ transform: `rotate(${rotation}deg)` }} />
          {result && !spinning && <p>🎉 You won: {result.label}!</p>}
          {!result && !spinning && <p>{spinsRemaining > 0 ? `${spinsRemaining} spin${spinsRemaining > 1 ? 's' : ''} available` : 'No spins left today'}</p>}
          {spinning && <p>Spinning...</p>}
        </div>
        <div className="modal-actions">
          <button className="btn secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn" onClick={handleSpin} disabled={spinning || spinsRemaining <= 0}>
            Spin
          </button>
        </div>
      </div>
    </div>
  );
}
