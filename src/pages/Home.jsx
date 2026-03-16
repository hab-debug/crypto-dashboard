import React, { useEffect, useState } from "react";
import {
  fetchCoins,
  fetchTrendingCoins,
  fetchGlobalStats,
} from "../api/cryptoApi";

import CoinCard from "../components/CoinCard";
import { Link } from "react-router-dom";
import CountUp from "react-countup";

import "./Home.css";

function Home() {
  const [coins, setCoins] = useState([]);
  const [trending, setTrending] = useState([]);
  const [stats, setStats] = useState(null);

  const loadData = async () => {
    const coinsData = await fetchCoins();
    const trendingData = await fetchTrendingCoins();
    const statsData = await fetchGlobalStats();

    setCoins(coinsData.slice(0, 12));
    setTrending(trendingData);
    setStats(statsData);
  };

  useEffect(() => {
    loadData();

    const interval = setInterval(() => {
      loadData();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">

      <h1 className="title">Crypto Dashboard</h1>

    {stats && (
  <div className="global-stats">

    <div className="stat">
      <h3>Market Cap</h3>
      <p>
        $
        <CountUp
          key={stats.total_market_cap.usd}
          start={0}
          end={Number(stats.total_market_cap.usd)}
          duration={60}
          separator=","
        />
      </p>
    </div>

    <div className="stat">
      <h3>24h Volume</h3>
      <p>
        $
        <CountUp
          key={stats.total_volume.usd}
          start={0}
          end={Number(stats.total_volume.usd)}
          duration={60}
          separator=","
        />
      </p>
    </div>

    <div className="stat">
      <h3>BTC Dominance</h3>
      <p>
        <CountUp
          key={stats.market_cap_percentage.btc}
          start={0}
          end={Number(stats.market_cap_percentage.btc)}
          duration={60}
          decimals={2}
        />
        %
      </p>
    </div>

    <div className="stat">
      <h3>Active Coins</h3>
      <p>
        <CountUp
          key={stats.active_cryptocurrencies}
          start={0}
          end={Number(stats.active_cryptocurrencies)}
          duration={60}
          separator=","
        />
      </p>
    </div>

  </div>
)}

      <h2 className="section-title">Trending Coins</h2>

      <div className="trending-grid">
        {trending.map((coin) => (
          <Link
            key={coin.item.id}
            to={`/coin/${coin.item.id}`}
            className="trending-card"
          >
            <img src={coin.item.small} alt="" />
            <p>{coin.item.name}</p>
          </Link>
        ))}
      </div>

      <h2 className="section-title">Top Cryptocurrencies</h2>

      <div className="coin-grid">
        {coins.map((coin) => (
          <CoinCard key={coin.id} coin={coin} />
        ))}
      </div>

    </div>
  );
}

export default Home;