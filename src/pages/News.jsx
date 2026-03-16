import React, { useEffect, useState } from "react";
import { fetchCryptoNews } from "../api/cryptoApi";
import "./News.css";

function News() {

  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {

      const data = await fetchCryptoNews();

      // Ensure we always set an array
      if (data && data.Data) {
        setNews(data.Data);
      } else if (Array.isArray(data)) {
        setNews(data);
      } else {
        setNews([]);
      }

    } catch (error) {
      console.error("Error loading news:", error);
      setNews([]);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="news-page container">
        <h1>Latest Crypto News</h1>
        <p>Loading news...</p>
      </div>
    );
  }

  return (
    <div className="news-page container">

      <h1>Latest Crypto News</h1>

      {news.length === 0 ? (
        <p>No news available right now.</p>
      ) : (

        <div className="news-grid">

          {news.map((article, index) => (

            <a
              key={article.id || index}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="news-card"
            >

              <img
                src={
                  article.imageurl
                    ? `https://www.cryptocompare.com${article.imageurl}`
                    : "https://via.placeholder.com/400x200"
                }
                alt={article.title}
              />

              <h3>{article.title}</h3>

              <p>
                {article.body
                  ? article.body.slice(0, 120) + "..."
                  : "No description available"}
              </p>

              <span>{article.source || "Crypto News"}</span>

            </a>

          ))}

        </div>

      )}

    </div>
  );
}

export default News;