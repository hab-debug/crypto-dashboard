import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  fetchCoinById,
  fetchCoinChart,
} from "../api/cryptoApi";

import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

import { Line } from "react-chartjs-2";

import "./Coin.css";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function Coin() {

  const { id } = useParams();

  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState(null);

  /* =========================
  LOAD COIN DATA
  ========================= */

  const loadCoin = useCallback(async () => {

    const data = await fetchCoinById(id);

    setCoin(data);

  }, [id]);

  /* =========================
  LOAD CHART DATA
  ========================= */

  const loadChart = useCallback(async () => {

    const data = await fetchCoinChart(id);

    if (!data) return;

    setChartData({
      labels: data.prices.map((price) =>
        new Date(price[0]).toLocaleDateString()
      ),

      datasets: [
        {
          data: data.prices.map((price) => price[1]),
          borderColor: "#00c853",
          borderWidth: 2,
          fill: false,
        },
      ],
    });

  }, [id]);

  /* =========================
  FETCH DATA
  ========================= */

  useEffect(() => {

    loadCoin();
    loadChart();

    const interval = setInterval(() => {
      loadCoin();
    }, 10000);

    return () => clearInterval(interval);

  }, [loadCoin, loadChart]);

  if (!coin) return <p className="loading">Loading coin...</p>;

  return (
    <div className="coin-page">

      <div className="coin-header">

        <img src={coin.image.large} alt="" />

        <h1>{coin.name}</h1>

        <h2>${coin.market_data.current_price.usd}</h2>

      </div>

      {chartData && (

        <div className="chart-container">
          <Line data={chartData} />
        </div>

      )}

      <div
        className="coin-description"
        dangerouslySetInnerHTML={{
          __html: coin.description.en.slice(0, 400),
        }}
      ></div>

    </div>
  );
}

export default Coin;