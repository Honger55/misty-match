import { useEffect, useState } from 'react';
import { usePlayerStore } from '../state/playerStore';

interface FloatItem {
  id: number;
  amount: number;
}

/** Watches the player's coin balance and shows a brief "+N" float near the top of the screen whenever it increases. */
export function CoinFloat() {
  const coins = usePlayerStore((s) => s.coins);
  const [items, setItems] = useState<FloatItem[]>([]);
  const [prevCoins, setPrevCoins] = useState(coins);

  useEffect(() => {
    if (coins > prevCoins) {
      const id = Date.now();
      setItems((cur) => [...cur, { id, amount: coins - prevCoins }]);
      setTimeout(() => setItems((cur) => cur.filter((i) => i.id !== id)), 900);
    }
    setPrevCoins(coins);
  }, [coins, prevCoins]);

  return (
    <>
      {items.map((item) => (
        <span key={item.id} className="coin-float" style={{ top: 14, right: 70 }}>
          +{item.amount} 🪙
        </span>
      ))}
    </>
  );
}
