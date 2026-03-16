import React, { useEffect, useState } from "react";
import { fetchCoins } from "../api/cryptoApi";
import { Link } from "react-router-dom";
import "./Markets.css";

function Markets() {

  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState("market_cap");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  /* =========================
  FETCH COINS
  ========================= */

  const loadCoins = async () => {

    setLoading(true);

    try {
      const data = await fetchCoins(page);

      if (!data) return;

      setCoins(data);
      setFilteredCoins(data);

    } catch (error) {
      console.error("Error loading coins:", error);
    }

    setLoading(false);
  };

  /* =========================
  INITIAL LOAD + PAGE CHANGE
  ========================= */

  useEffect(() => {
    loadCoins();
  }, [page]);

  /* =========================
  AUTO REFRESH (30 seconds)
  ========================= */

  useEffect(() => {

    const interval = setInterval(() => {
      loadCoins();
    }, 30000);

    return () => clearInterval(interval);

  }, [page]);

  /* =========================
  SEARCH FILTER
  ========================= */

  useEffect(() => {

    const filtered = coins.filter((coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredCoins(filtered);

  }, [search, coins]);

  /* =========================
  SORT FUNCTION
  ========================= */

  const sortCoins = (key) => {

    setSortKey(key);

    const sorted = [...filteredCoins].sort((a, b) => {

      const valueA = a[key] ?? 0;
      const valueB = b[key] ?? 0;

      return valueB - valueA;

    });

    setFilteredCoins(sorted);
  };

  return (
    <div className="container markets">

      <h1>Crypto Market</h1>

      {/* SEARCH BAR */}

      <div className="market-search">

        <input
          type="text"
          placeholder="Search coins..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* SORT BUTTONS */}

      <div className="sort-buttons">

        <button
          onClick={() => sortCoins("current_price")}
        >
          Sort by Price
        </button>

        <button
          onClick={() => sortCoins("market_cap")}
        >
          Sort by Market Cap
        </button>

        <button
          onClick={() => sortCoins("price_change_percentage_24h")}
        >
          Sort by 24h Change
        </button>

      </div>

      {/* TABLE */}

      <div className="table-wrapper">

        {loading ? (
          <p>Loading coins...</p>
        ) : (

          <table>

            <thead>

              <tr>
                <th>Coin</th>
                <th>Price</th>
                <th>24h</th>
                <th>Market Cap</th>
                <th>7d</th>
              </tr>

            </thead>

            <tbody>

              {filteredCoins.map((coin) => (

                <tr key={coin.id}>

                  <td>

                    <Link
                      to={`/coin/${coin.id}`}
                      className="coin-link"
                    >

                      <img
                        src={coin.image}
                        alt=""
                        width="25"
                      />

                      {coin.name}

                    </Link>

                  </td>

                  <td>
                    ${coin.current_price?.toLocaleString()}
                  </td>

                  <td
                    className={
                      coin.price_change_percentage_24h > 0
                        ? "green"
                        : "red"
                    }
                  >
                    {coin.price_change_percentage_24h?.toFixed(2)}%
                  </td>

                  <td>
                    ${coin.market_cap?.toLocaleString()}
                  </td>

                  <td>

                    <div className="sparkline">

                      {coin.sparkline_in_7d?.price
                        ?.slice(-20)
                        .map((p, i) => (

                          <span
                            key={i}
                            style={{
                              height: `${p / 10}px`,
                            }}
                          ></span>

                        ))}

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

      {/* PAGINATION */}

      <div className="pagination">

        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <span>
          Page {page}
        </span>

        <button
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default Markets;