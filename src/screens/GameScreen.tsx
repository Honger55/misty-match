import { useEffect, useRef, useState } from 'react';
import { Board } from '../components/Board';
import { BoosterBar } from '../components/BoosterBar';
import { GameHUD } from '../components/GameHUD';
import { LevelCompleteModal } from '../components/LevelCompleteModal';
import { StuckModal } from '../components/StuckModal';
import { CoinFloat } from '../components/CoinFloat';
import { useGameSessionStore, finalizeLevelResult } from '../state/gameSessionStore';
import { milestonesForLevel, TOTAL_LEVELS } from '../levels/levelConfig';
import { BOOSTER_COSTS } from '../economy/constants';
import { usePlayerStore } from '../state/playerStore';
import { useNavStore } from '../state/navStore';

export function GameScreen() {
  const level = useNavStore((s) => s.activeLevel);
  const goHome = useNavStore((s) => s.goHome);
  const goToLevel = useNavStore((s) => s.goToLevel);

  const session = useGameSessionStore();
  const coins = usePlayerStore((s) => s.coins);
  const boosterStock = usePlayerStore((s) => s.boosterStock);

  const [bombArmed, setBombArmed] = useState(false);
  const [exploding, setExploding] = useState(false);
  const finalizedRef = useRef(false);

  useEffect(() => {
    session.startLevel(level);
    setBombArmed(false);
    setExploding(false);
    finalizedRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  useEffect(() => {
    if (session.status !== 'playing' || session.timeRemainingSeconds === null) return;
    const timer = setInterval(() => session.tickTimer(), 1000);
    return () => clearInterval(timer);
  }, [session.status, session.timeRemainingSeconds === null]);

  useEffect(() => {
    if (session.status === 'won' && !finalizedRef.current) {
      finalizedRef.current = true;
      setExploding(true);
      setTimeout(() => finalizeLevelResult(), 550);
    }
  }, [session.status]);

  function handleTapCell(pos: { row: number; col: number }) {
    if (bombArmed) {
      const cell = session.board[pos.row]?.[pos.col];
      if (!cell || !cell.active || cell.value === null) return;
      session.useBomb(pos);
      setBombArmed(false);
    } else {
      session.selectCell(pos);
    }
  }

  const freeAddRowsRemaining = Math.max(0, (session.config?.freeAddRows ?? 0) - session.freeAddRowsUsedThisLevel);
  const canAffordAddRow = freeAddRowsRemaining > 0 || boosterStock.extraRowAdd > 0 || coins >= BOOSTER_COSTS.extraRowAdd;
  const hasNextLevel = level < TOTAL_LEVELS;

  return (
    <div className="home-screen">
      <GameHUD
        level={level}
        timeRemainingSeconds={session.timeRemainingSeconds}
        onHome={goHome}
        onRestart={() => session.restartLevel()}
      />
      <div className="board-wrap">
        <Board
          board={session.board}
          selected={session.selected}
          hintPair={session.hintPair}
          badTap={session.badTap}
          lastMatch={session.lastMatch}
          clearEventId={session.clearEventId}
          bombArmed={bombArmed}
          exploding={exploding}
          onTapCell={handleTapCell}
        />
      </div>
      <BoosterBar
        freeAddRowsRemaining={freeAddRowsRemaining}
        bombArmed={bombArmed}
        canUndo={session.history.length > 0}
        onHint={() => session.useHint()}
        onToggleBomb={() => setBombArmed((v) => !v)}
        onUndo={() => session.useUndo()}
        onAddRow={() => session.useAddRow()}
      />
      <CoinFloat />

      {session.status === 'won' && session.lastResult && (
        <LevelCompleteModal
          stars={session.lastResult.stars}
          score={session.lastResult.score}
          coins={session.lastResult.coins}
          isFirstClear={session.lastResult.isFirstClear}
          milestones={milestonesForLevel(level)}
          hasNextLevel={hasNextLevel}
          onNextLevel={() => goToLevel(level + 1)}
          onHome={goHome}
        />
      )}

      {(session.status === 'stuck' || session.status === 'timeout') && (
        <StuckModal
          reason={session.status}
          canAddRow={session.status === 'stuck' && canAffordAddRow}
          onAddRow={() => session.useAddRow()}
          onRestart={() => session.restartLevel()}
          onHome={goHome}
        />
      )}
    </div>
  );
}
