"use client";

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [tickers, setTickers] = useState('');
  const [stockData, setStockData] = useState<{ [key: string]: any }>({});
  const [newsData, setNewsData] = useState<{ [key: string]: any }>({});
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setStockData({});
    setNewsData({});

    try {
      const stockResponse = await fetch(`/api/stocks?tickers=${tickers}`);
      const stockResult = await stockResponse.json();
      setStockData(stockResult);

      const newsResponse = await fetch(`/api/news?tickers=${tickers}`);
      const newsResult = await newsResponse.json();
      setNewsData(newsResult);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Stock and News Tracker</h1>
        </div>

        <div className={styles.ctas}>
          <input
            type="text"
            value={tickers}
            onChange={(e) => setTickers(e.target.value)}
            placeholder="Enter stock tickers (e.g., GOOG,AAPL)"
            className={styles.input}
          />
          <button onClick={fetchData} disabled={loading} className={styles.button}>
            {loading ? 'Loading...' : 'Get Data'}
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <h2>Stock Prices</h2>
            {Object.keys(stockData).map((ticker) => (
              <div key={ticker} className={styles.card}>
                <h3>{ticker}</h3>
                {stockData[ticker].error ? (
                  <p>{stockData[ticker].error}</p>
                ) : (
                  <p>{stockData[ticker].map((price: number) => price.toFixed(2)).join(', ')}</p>
                )}
              </div>
            ))}
          </div>

          <div className={styles.section}>
            <h2>News Feed</h2>
            {Object.keys(newsData).map((ticker) => (
              <div key={ticker} className={styles.card}>
                <h3>{ticker}</h3>
                {newsData[ticker].error ? (
                  <p>{newsData[ticker].error}</p>
                ) : (
                  <ul>
                    {newsData[ticker].map((article: any, index: number) => (
                      <li key={index}>
                        <a href={article.url} target="_blank" rel="noopener noreferrer">
                          {article.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
