import React, { useState } from 'react'
import { NEWS_ITEMS } from '../data/mockData.js'
import styles from './NewsFeed.module.css'

const SENTIMENT_CONFIG = {
  bullish: { label: '▲ Bullish', color: 'var(--green)',  bg: 'var(--green-chip)',  text: 'var(--green-text)'  },
  bearish: { label: '▼ Bearish', color: 'var(--red)',    bg: 'var(--red-chip)',    text: 'var(--red-text)'    },
  neutral: { label: '◆ Neutral', color: 'var(--amber)',  bg: 'var(--amber-bg)',    text: 'var(--amber-text)'  },
}

export default function NewsFeed({ stocks, onSelectStock }) {
  const [filter, setFilter] = useState('All')

  const tickers = ['All', ...Array.from(new Set(NEWS_ITEMS.map((n) => n.ticker)))]

  const filtered = filter === 'All'
    ? NEWS_ITEMS
    : NEWS_ITEMS.filter((n) => n.ticker === filter)

  function handleClick(ticker) {
    const stock = stocks.find((s) => s.ticker === ticker)
    if (stock) onSelectStock(stock.id)
  }

  return (
    <div className={styles.sidebar}>
      {/* Sidebar header */}
      <div className={styles.header}>
        <div className={styles.title}>Market News</div>
        <div className={styles.liveBadge}>{NEWS_ITEMS.length} LIVE</div>
      </div>

      {/* Ticker filter pills */}
      <div className={styles.filterRow}>
        {tickers.map((t) => (
          <button
            key={t}
            className={`${styles.pill} ${filter === t ? styles.pillActive : ''}`}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* News list */}
      <div className={styles.feed}>
        {filtered.map((n) => {
          const sent = SENTIMENT_CONFIG[n.sentiment] || SENTIMENT_CONFIG.neutral
          const stock = stocks.find((s) => s.ticker === n.ticker)
          return (
            <div
              key={n.id}
              className={styles.newsItem}
              style={{ '--accent': n.color }}
              onClick={() => handleClick(n.ticker)}
            >
              <div className={styles.meta}>
                <span
                  className={styles.tickerChip}
                  style={{ color: n.color, borderColor: n.color + '44', background: n.color + '16' }}
                >
                  {n.ticker}
                </span>
                <span className={styles.source}>{n.source}</span>
                <span className={styles.time}>{n.time}</span>
              </div>

              <div className={styles.headline}>{n.headline}</div>
              <div className={styles.summary}>{n.summary}</div>

              <div className={styles.footer}>
                <span
                  className={styles.sentiment}
                  style={{ background: sent.bg, color: sent.text }}
                >
                  {sent.label}
                </span>
                {stock && (
                  <span className={`${styles.stockPrice} mono`} style={{ color: stock.changePct >= 0 ? 'var(--green)' : 'var(--red)' }}>
                    ${stock.price.toFixed(2)} {stock.changePct >= 0 ? '▲' : '▼'} {Math.abs(stock.changePct).toFixed(2)}%
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
