import React from 'react'
import { useTheme }   from './hooks/useTheme.js'
import { useStocks }  from './hooks/useStocks.js'
import Header         from './components/Header.jsx'
import SummaryCards   from './components/SummaryCards.jsx'
import StockChart     from './components/StockChart.jsx'
import StocksTable    from './components/StocksTable.jsx'
import NewsFeed       from './components/NewsFeed.jsx'
import MarketTicker   from './components/MarketTicker.jsx'
import styles         from './App.module.css'

export default function App() {
  const { theme, toggle: toggleTheme, isDark } = useTheme()
  const { stocks, selectedStock, stats, selectStock, paused, togglePause, addStock, removeStock } = useStocks()

  return (
    <div className={styles.appShell}>
      {/* ── Top Bar ── */}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        paused={paused}
        onTogglePause={togglePause}
      />

      {/* ── Body ── */}
      <div className={styles.body}>
        {/* ── Main Column ── */}
        <main className={styles.main}>
          <SummaryCards stats={stats} />
          <StockChart stock={selectedStock} />
          <StocksTable
            stocks={stocks}
            selectedId={selectedStock.id}
            onSelect={selectStock}
            onAddStock={addStock}
            onRemoveStock={removeStock}
          />
        </main>

        {/* ── Sidebar ── */}
        <aside className={styles.aside}>
          <NewsFeed stocks={stocks} onSelectStock={selectStock} />
        </aside>
      </div>

      {/* ── Market Ticker ── */}
      <MarketTicker />
    </div>
  )
}
