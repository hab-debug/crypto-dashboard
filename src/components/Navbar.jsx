import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { searchCoins } from "../api/cryptoApi";
import "./Navbar.css";

function Navbar() {
  const [theme, setTheme] = useState("light");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  // Load theme from localStorage or default to light
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.body.className = savedTheme;
  }, []);

  // Toggle between light and dark mode
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.className = newTheme;
    localStorage.setItem("theme", newTheme);
  };

  // Search coins
  const handleSearch = async (value) => {
    setQuery(value);
    if (value.length < 2) {
      setResults([]);
      return;
    }
    try {
      const coins = await searchCoins(value);
      setResults(coins.slice(0, 5));
    } catch (err) {
      console.error("Search error:", err);
      setResults([]);
    }
  };

  // Select a coin from search results
  const selectCoin = (id) => {
    setQuery("");
    setResults([]);
    navigate(`/coin/${id}`);
    setMenuOpen(false); // close mobile menu if open
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">CryptoDash</Link>
      </div>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/markets" onClick={() => setMenuOpen(false)}>Markets</Link>
        <Link to="/portfolio" onClick={() => setMenuOpen(false)}>Portfolio</Link>
        <Link to="/news" onClick={() => setMenuOpen(false)}>News</Link>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search crypto..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
        />

        {results.length > 0 && (
          <div className="search-results">
            {results.map((coin) => (
              <div
                key={coin.id}
                className="search-item"
                onClick={() => selectCoin(coin.id)}
              >
                <img src={coin.thumb} alt={coin.name} />
                {coin.name}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="navbar-actions">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀"}
        </button>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>
    </nav>
  );
}

export default Navbar;