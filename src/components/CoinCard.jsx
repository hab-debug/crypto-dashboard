import React from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import "./CoinCard.css";

function CoinCard({ coin }) {
  if (!coin) return null;

  const priceChange = coin.price_change_percentage_24h;

  return (
    <Link to={`/coin/${coin.id}`} className="coin-card">

      <div className="coin-header">
        <img src={coin.image} alt={coin.name} />
        <h3>{coin.name}</h3>
        <span className="coin-symbol">{coin.symbol.toUpperCase()}</span>
      </div>

      <div className="coin-body">

        <p>
          Price: $
          <span>
            <CountUp
              start={0}
              end={Number(coin.current_price)}
              duration={60}
              separator=","
              decimals={2}
            />
          </span>
        </p>

        <p>
          24h Change:{" "}
          <span className={priceChange >= 0 ? "positive" : "negative"}>
            <CountUp
              start={0}
              end={Number(priceChange)}
              duration={60}
              decimals={2}
            />
            %
          </span>
        </p>

        <p>
          Market Cap: $
          <span>
            <CountUp
              start={0}
              end={Number(coin.market_cap)}
              duration={60}
              separator=","
            />
          </span>
        </p>

      </div>

    </Link>
  );
}

export default CoinCard;