import React, { useEffect, useState } from "react";
import "./Stats.css";

function Stats() {
  const [stats, setStats] = useState({
    marketCap: 0,
    coins: 0,
    exchanges: 0,
  });

  useEffect(() => {
    const target = {
      marketCap: 100000000000000,
      coins: 100000,
      exchanges: 1000,
    };

    let start = { ...stats };
    const duration = 10000; // milliseconds
    const steps = 60;
    let count = 0;

    const interval = setInterval(() => {
      count++;
      setStats({
        marketCap: Math.min(
          start.marketCap + (target.marketCap - start.marketCap) * (count / steps),
          target.marketCap
        ),
        coins: Math.min(
          start.coins + (target.coins - start.coins) * (count / steps),
          target.coins
        ),
        exchanges: Math.min(
          start.exchanges + (target.exchanges - start.exchanges) * (count / steps),
          target.exchanges
        ),
      });

      if (count >= steps) clearInterval(interval);
    }, duration / steps);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="stats">
      <div className="stat-card">
        <h2>${Math.round(stats.marketCap).toLocaleString()}</h2>
        <p>Market Cap</p>
      </div>
      <div className="stat-card">
        <h2>{Math.round(stats.coins).toLocaleString()}</h2>
        <p>Coins</p>
      </div>
      <div className="stat-card">
        <h2>{Math.round(stats.exchanges).toLocaleString()}</h2>
        <p>Exchanges</p>
      </div>
    </div>
  );
}

export default Stats;