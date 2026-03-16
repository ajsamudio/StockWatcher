import React, { useState, useMemo } from 'react'
import { generateSparkData, formatCurrency, formatPct, formatSign } from '../utils/finance.js'
import { SparkLine } from './SparkLine.jsx'
import AddStockModal from './AddStockModal.jsx'
import styles from './StocksTable.module.css'

const TABS = ['All', 'Gainers', 'Losers']

export default function StocksTable({ stocks, selectedId, onSelect, onAddStock, onRemoveStock }) {
  const [tab, setTab] = useState('All')
  const [sortKey, setSortKey] = useState('changePct')
  const [sortDir, setSortDir] = useState(-1) // -1 = desc
  const [showAddModal, setShowAddModal] = useState(false)

  const filtered = useMemo(() => {
    let list = [...stocks]
    if (tab === 'Gainers') list = list.filter((s) => s.changePct >= 0)
    if (tab === 'Losers')  list = list.filter((s) => s.changePct < 0)
    list.sort((a, b) => (a[sortKey] - b[sortKey]) * sortDir)
    return list
  }, [stocks, tab, sortKey, sortDir])

  function handleSort(key) {
    if (sortKey === key) setSortDir((d) => -d)
    else { setSortKey(key); setSortDir(-1) }
  }

  function SortIcon({ col }) {
    if (sortKey !== col) return <span className={styles.sortNeutral}>↕</span>
    return <span className={styles.sortActive}>{sortDir === -1 ? '↓' : '↑'}</span>
  }

  return (
    <div className={styles.wrapper}>
      {showAddModal && (
        <AddStockModal
          onAdd={onAddStock}
          onClose={() => setShowAddModal(false)}
          existingStocks={stocks}
        />
      )}

      {/* Header row */}
      <div className={styles.sectionHeader}>
        <span className={styles.sectionTitle}>Holdings</span>
        <div className={styles.headerRight}>
          <div className={styles.tabs}>
            {TABS.map((t) => (
              <button
                key={t}
                className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <button className={styles.addBtn} onClick={() => setShowAddModal(true)}>
            + Add Stock
          </button>
        </div>
      </div>

      {/* Table */}
      <div className={styles.table}>
        <div className={styles.thead}>
          <span className={styles.thLeft}>Stock</span>
          <span className={styles.thRight} onClick={() => handleSort('price')} style={{cursor:'pointer'}}>
            Price <SortIcon col="price" />
          </span>
          <span className={styles.thRight} onClick={() => handleSort('changePct')} style={{cursor:'pointer'}}>
            Change <SortIcon col="changePct" />
          </span>
          <span className={styles.thRight}>Mkt Cap</span>
          <span className={styles.thRight} onClick={() => handleSort('shares')} style={{cursor:'pointer'}}>
            Holdings <SortIcon col="shares" />
          </span>
          <span className={styles.thRight}>7D</span>
        </div>

        {filtered.map((s) => {
          const up = s.changePct >= 0
          const isSelected = s.id === selectedId
          return (
            <div
              key={s.id}
              className={`${styles.row} ${isSelected ? styles.rowSelected : ''}`}
              onClick={() => onSelect(s.id)}
            >
              {/* Stock identity */}
              <div className={styles.stockInfo}>
                <div
                  className={styles.icon}
                  style={{ background: s.colorBg, color: s.color }}
                >
                  {s.ticker.slice(0, 4)}
                </div>
                <div>
                  <div className={styles.ticker}>{s.ticker}</div>
                  <div className={styles.stockName}>{s.name}</div>
                </div>
              </div>

              {/* Price */}
              <div className={`${styles.cell} mono`}>{formatCurrency(s.price)}</div>

              {/* Change */}
              <div className={styles.cell}>
                <span className={`${styles.badge} ${up ? styles.badgeUp : styles.badgeDown}`}>
                  {up ? '▲' : '▼'} {Math.abs(s.changePct).toFixed(2)}%
                </span>
              </div>

              {/* Mkt Cap */}
              <div className={`${styles.cell} mono muted`}>{s.mktCap}</div>

              {/* Holdings value */}
              <div className={styles.cellStack}>
                <span className={`mono`} style={{fontSize:12}}>{formatCurrency(s.price * s.shares, 0)}</span>
                <span className={`mono muted`} style={{fontSize:10}}>{s.shares} shares</span>
              </div>

              {/* Sparkline + remove */}
              <div className={styles.sparkCell}>
                <SparkLine data={generateSparkData(s.changePct)} up={up} />
                <button
                  className={styles.removeBtn}
                  title="Remove stock"
                  onClick={(e) => { e.stopPropagation(); onRemoveStock(s.id) }}
                >✕</button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
