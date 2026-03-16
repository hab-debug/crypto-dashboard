const BASE_URL = "https://api.coingecko.com/api/v3";

/*
Some browsers block CoinGecko from local networks.
This proxy avoids CORS issues during development.
*/

const CORS_PROXY = "https://corsproxy.io/?";

const getUrl = (url) => {
  if (
    window.location.hostname === "localhost" ||
    window.location.hostname.startsWith("192.")
  ) {
    return `${CORS_PROXY}${encodeURIComponent(url)}`;
  }

  return url;
};

/* ===========================
   Fetch Market Coins
=========================== */

export const fetchCoins = async (page = 1) => {
  try {
    const url = getUrl(
      `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=${page}&sparkline=true`
    );

    const res = await fetch(url);

    if (!res.ok) throw new Error("Failed to fetch coins");

    return await res.json();
  } catch (error) {
    console.error("Coin fetch error:", error);
    return [];
  }
};

/* ===========================
   Fetch Single Coin
=========================== */

export const fetchCoinById = async (id) => {
  try {
    const url = getUrl(`${BASE_URL}/coins/${id}`);

    const res = await fetch(url);

    if (!res.ok) throw new Error("Failed to fetch coin");

    return await res.json();
  } catch (error) {
    console.error("Coin error:", error);
    return null;
  }
};

/* ===========================
   Fetch Chart Data
=========================== */

export const fetchCoinChart = async (id) => {
  try {
    const url = getUrl(
      `${BASE_URL}/coins/${id}/market_chart?vs_currency=usd&days=7`
    );

    const res = await fetch(url);

    if (!res.ok) throw new Error("Chart fetch failed");

    return await res.json();
  } catch (error) {
    console.error("Chart error:", error);
    return null;
  }
};

/* ===========================
   Trending Coins
=========================== */

export const fetchTrendingCoins = async () => {
  try {
    const url = getUrl(`${BASE_URL}/search/trending`);

    const res = await fetch(url);

    if (!res.ok) throw new Error("Trending fetch failed");

    const data = await res.json();

    return data.coins;
  } catch (error) {
    console.error("Trending error:", error);
    return [];
  }
};

/* ===========================
   Global Market Stats
=========================== */

export const fetchGlobalStats = async () => {
  try {
    const url = getUrl(`${BASE_URL}/global`);

    const res = await fetch(url);

    if (!res.ok) throw new Error("Global stats failed");

    const data = await res.json();

    return data.data;
  } catch (error) {
    console.error("Global stats error:", error);
    return null;
  }
};

/* ===========================
   Search Coins
=========================== */

export const searchCoins = async (query) => {
  try {
    const url = getUrl(`${BASE_URL}/search?query=${query}`);

    const res = await fetch(url);

    if (!res.ok) throw new Error("Search failed");

    const data = await res.json();

    return data.coins;
  } catch (error) {
    console.error("Search error:", error);
    return [];
  }
};

/* ===========================
   Crypto News
=========================== */

export const fetchCryptoNews = async () => {
  try {
    const res = await fetch(
      "https://min-api.cryptocompare.com/data/v2/news/?lang=EN"
    );

    if (!res.ok) throw new Error("News fetch failed");

    const data = await res.json();

    return data.Data;
  } catch (error) {
    console.error("News error:", error);
    return [];
  }
};