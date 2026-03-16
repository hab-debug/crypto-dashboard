import React, { useRef } from "react";
import { Link } from "react-router-dom";
import "./Trending.css";

function Trending({ coins }) {
  const sliderRef = useRef(null);

  if (!coins || coins.length === 0) return null;

  // Optional: swipe support for mobile
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  let startX = 0;
  let scrollLeft = 0;

  const onTouchStart = (e) => {
    if (!isTouchDevice) return;
    startX = e.touches[0].pageX - sliderRef.current.offsetLeft;
    scrollLeft = sliderRef.current.scrollLeft;
  };

  const onTouchMove = (e) => {
    if (!isTouchDevice) return;
    const x = e.touches[0].pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2; // scroll-fast
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div
      className="trending"
      ref={sliderRef}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
    >
      <div className="trending-slider">
        {coins.map((coin) => (
          <Link
            key={coin.id}
            to={`/coin/${coin.id}`}
            className="trend-card"
          >
            <img src={coin.image} alt={coin.name} />
            <p>{coin.symbol.toUpperCase()}</p>
            <span className={coin.price_change_percentage_24h > 0 ? "green" : "red"}>
              {coin.price_change_percentage_24h?.toFixed(2)}%
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Trending;