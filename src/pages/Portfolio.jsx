import React, { useState, useEffect } from "react";
import { fetchCoins } from "../api/cryptoApi";
import "./Portfolio.css";

function Portfolio() {
  const [coins, setCoins] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    loadCoins();

    const saved = localStorage.getItem("portfolio");

    if (saved) {
      setPortfolio(JSON.parse(saved));
    }
  }, []);

  const loadCoins = async () => {
    const data = await fetchCoins(1);
    setCoins(data);
  };

  const addAsset = () => {
    if (!selectedCoin || !amount) return;

    const coin = coins.find((c) => c.id === selectedCoin);

    const newAsset = {
      id: coin.id,
      name: coin.name,
      price: coin.current_price,
      amount: Number(amount),
    };

    const updated = [...portfolio, newAsset];

    setPortfolio(updated);

    localStorage.setItem("portfolio", JSON.stringify(updated));

    setAmount("");
  };

  const totalValue = portfolio.reduce((acc, asset) => {
    return acc + asset.price * asset.amount;
  }, 0);

  return (
    <div className="portfolio-page container">

      <h1>Your Crypto Portfolio</h1>

      <div className="portfolio-form">

        <select
          value={selectedCoin}
          onChange={(e) => setSelectedCoin(e.target.value)}
        >
          <option value="">Select Coin</option>

          {coins.map((coin) => (
            <option key={coin.id} value={coin.id}>
              {coin.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={addAsset}>
          Add Asset
        </button>

      </div>

      <h2>Total Value: ${totalValue.toLocaleString()}</h2>

      {/* TABLE WRAPPER (for mobile scrolling) */}
      <div className="portfolio-table-wrapper">

        <table className="portfolio-table">

          <thead>
            <tr>
              <th>Coin</th>
              <th>Amount</th>
              <th>Price</th>
              <th>Value</th>
            </tr>
          </thead>

          <tbody>

            {portfolio.map((asset, index) => (

              <tr key={index}>

                <td>{asset.name}</td>

                <td>{asset.amount}</td>

                <td>${asset.price}</td>

                <td>${(asset.price * asset.amount).toLocaleString()}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Portfolio;