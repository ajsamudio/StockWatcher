import React, { useState } from 'react'
import styles from './AddStockModal.module.css'

const SECTOR_OPTIONS = [
  'Technology', 'Communication', 'Consumer Cyclical', 'Consumer Defensive',
  'Healthcare', 'Financials', 'Industrials', 'Energy', 'Materials',
  'Real Estate', 'Utilities', 'Other',
]

const STOCK_COLORS = [
  { color: '#4d9fff', colorBg: '#4d9fff18' },
  { color: '#00d4a0', colorBg: '#00d4a018' },
  { color: '#a855f7', colorBg: '#a855f718' },
  { color: '#ffb84d', colorBg: '#ffb84d18' },
  { color: '#ff7a2f', colorBg: '#ff7a2f18' },
  { color: '#ff4d6a', colorBg: '#ff4d6a18' },
  { color: '#06b6d4', colorBg: '#06b6d418' },
  { color: '#84cc16', colorBg: '#84cc1618' },
]

function pickColor(ticker, existingColors) {
  // Pick a color not already used if possible
  const used = new Set(existingColors)
  const available = STOCK_COLORS.filter((c) => !used.has(c.color))
  const pool = available.length > 0 ? available : STOCK_COLORS
  // Use ticker char sum to deterministically pick
  const idx = ticker.split('').reduce((s, c) => s + c.charCodeAt(0), 0) % pool.length
  return pool[idx]
}

const EMPTY = { ticker: '', name: '', price: '', shares: '', avgCost: '', sector: 'Technology' }

export default function AddStockModal({ onAdd, onClose, existingStocks }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function validate() {
    const e = {}
    if (!form.ticker.trim()) e.ticker = 'Required'
    else if (existingStocks.find((s) => s.ticker === form.ticker.toUpperCase()))
      e.ticker = 'Already in watchlist'
    if (!form.name.trim()) e.name = 'Required'
    if (!form.price || isNaN(+form.price) || +form.price <= 0) e.price = 'Enter a valid price'
    if (!form.shares || isNaN(+form.shares) || +form.shares < 0) e.shares = 'Enter valid shares'
    if (!form.avgCost || isNaN(+form.avgCost) || +form.avgCost <= 0) e.avgCost = 'Enter a valid cost'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    const ticker = form.ticker.trim().toUpperCase()
    const price = parseFloat(form.price)
    const { color, colorBg } = pickColor(ticker, existingStocks.map((s) => s.color))

    onAdd({
      id: ticker,
      ticker,
      name: form.name.trim(),
      price,
      prevClose: price,
      change: 0,
      changePct: 0,
      mktCap: '—',
      volume: '—',
      avgVolume: '—',
      pe: 0,
      week52High: price,
      week52Low: price,
      shares: parseFloat(form.shares) || 0,
      avgCost: parseFloat(form.avgCost),
      color,
      colorBg,
      sector: form.sector,
    })
    onClose()
  }

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <span className={styles.title}>Add Stock</span>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Ticker Symbol</label>
              <input
                className={`${styles.input} ${errors.ticker ? styles.inputError : ''}`}
                placeholder="e.g. AAPL"
                value={form.ticker}
                onChange={(e) => set('ticker', e.target.value.toUpperCase())}
                maxLength={6}
              />
              {errors.ticker && <span className={styles.error}>{errors.ticker}</span>}
            </div>
            <div className={styles.field} style={{ flex: 2 }}>
              <label className={styles.label}>Company Name</label>
              <input
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                placeholder="e.g. Apple Inc."
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
              />
              {errors.name && <span className={styles.error}>{errors.name}</span>}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Current Price ($)</label>
              <input
                className={`${styles.input} ${errors.price ? styles.inputError : ''}`}
                type="number"
                placeholder="0.00"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => set('price', e.target.value)}
              />
              {errors.price && <span className={styles.error}>{errors.price}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Shares Owned</label>
              <input
                className={`${styles.input} ${errors.shares ? styles.inputError : ''}`}
                type="number"
                placeholder="0"
                min="0"
                step="1"
                value={form.shares}
                onChange={(e) => set('shares', e.target.value)}
              />
              {errors.shares && <span className={styles.error}>{errors.shares}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Avg Cost ($)</label>
              <input
                className={`${styles.input} ${errors.avgCost ? styles.inputError : ''}`}
                type="number"
                placeholder="0.00"
                min="0"
                step="0.01"
                value={form.avgCost}
                onChange={(e) => set('avgCost', e.target.value)}
              />
              {errors.avgCost && <span className={styles.error}>{errors.avgCost}</span>}
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Sector</label>
            <select
              className={styles.select}
              value={form.sector}
              onChange={(e) => set('sector', e.target.value)}
            >
              {SECTOR_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.addBtn}>Add to Watchlist</button>
          </div>
        </form>
      </div>
    </div>
  )
}
