# 📈 StockWatcher

A real-time stock portfolio dashboard built with React + Vite.  
Features live simulated price ticks, interactive charts, news feed, and dark/light theme.

---

## 🗂 Project Structure

```
StockWatcher/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies
├── README.md                   # This file
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Root layout (grid shell)
    ├── App.module.css          # Root layout styles
    │
    ├── components/
    │   ├── Header.jsx          # Top bar: logo, clock, theme toggle, pause
    │   ├── Header.module.css
    │   ├── SummaryCards.jsx    # 4 KPI cards (value, P&L, return, positions)
    │   ├── SummaryCards.module.css
    │   ├── StockChart.jsx      # Main interactive area chart (Recharts)
    │   ├── StockChart.module.css
    │   ├── StocksTable.jsx     # Holdings table with sort + filter tabs
    │   ├── StocksTable.module.css
    │   ├── SparkLine.jsx       # Inline SVG mini sparkline
    │   ├── NewsFeed.jsx        # Sidebar news with sentiment tags
    │   ├── NewsFeed.module.css
    │   ├── MarketTicker.jsx    # Bottom market indices bar
    │   └── MarketTicker.module.css
    │
    ├── hooks/
    │   ├── useTheme.js         # Dark/light theme with localStorage persistence
    │   └── useStocks.js        # Live price simulation, stock selection
    │
    ├── data/
    │   └── mockData.js         # Stock holdings, market indices, news items
    │
    ├── utils/
    │   └── finance.js          # Formatters, chart data gen, price tick, portfolio calc
    │
    └── styles/
        └── index.css           # Global CSS variables (light + dark themes)
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
cd StockWatcher
npm install
```

### 2. Start the dev server
```bash
npm run dev
```

Then open **http://localhost:5173** in your browser.

### 3. Build for production
```bash
npm run build
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 📊 Live Chart | Recharts area chart with 5 time ranges (1D/1W/1M/3M/1Y) |
| 💰 Portfolio KPIs | Total value, day P&L, total return, position count |
| 🔴 Live Prices | Prices tick every 2s with realistic simulation |
| ⏸ Pause/Resume | Freeze live ticks anytime |
| 📋 Holdings Table | Sortable by price, change, holdings — filterable by Gainers/Losers |
| ⚡ Sparklines | Inline 7-day mini charts per stock |
| 📰 News Feed | Sentiment-tagged news filterable by ticker |
| 🌙 Dark / Light | Theme toggle with localStorage persistence |
| 📈 Market Bar | S&P 500, NASDAQ, DOW, VIX, 10Y Yield, BTC at a glance |

---

## 🔌 Connecting Real Data (future)

To swap mock data for live prices, replace `tickPrice()` in `src/utils/finance.js`  
with a WebSocket feed from any of these free/paid providers:

- **Finnhub** — `wss://ws.finnhub.io?token=YOUR_KEY`
- **Polygon.io** — `wss://delayed.polygon.io/stocks`
- **Alpha Vantage** — REST polling every 60s (free tier)

For news, replace `src/data/mockData.js` NEWS_ITEMS with:
- **Finnhub News API** — `/api/v1/company-news`
- **Marketaux** — free 100 req/day with sentiment scoring
