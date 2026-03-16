import React, { useState, useEffect, useMemo } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { generateChartData, formatCurrency, formatSign, formatPct } from '../utils/finance.js'
import styles from './StockChart.module.css'

const RANGES = ['1D', '1W', '1M', '3M', '1Y']

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const val = payload[0].value
  return (
    <div className={styles.tooltip}>
      <div className={styles.tooltipTime}>{label}</div>
      <div className={`${styles.tooltipPrice} mono`}>{formatCurrency(val)}</div>
    </div>
  )
}

export default function StockChart({ stock }) {
  const [range, setRange] = useState('1D')
  const [chartData, setChartData] = useState([])

  const up = stock.changePct >= 0
  const color = up ? 'var(--green)' : 'var(--red)'
  const gradId = up ? 'gradUp' : 'gradDown'

  // Regenerate when stock or range changes
  useEffect(() => {
    const { data, labels } = generateChartData(stock.price, stock.changePct, range)
    setChartData(data.map((v, i) => ({ price: v, label: labels[i] })))
  }, [stock.id, range])

  const minVal = useMemo(() => Math.min(...chartData.map((d) => d.price)) * 0.999, [chartData])
  const maxVal = useMemo(() => Math.max(...chartData.map((d) => d.price)) * 1.001, [chartData])

  return (
    <div className={styles.container}>
      {/* Chart Header */}
      <div className={styles.chartHeader}>
        <div className={styles.stockInfo}>
          <div
            className={styles.tickerBadge}
            style={{ background: stock.colorBg, color: stock.color }}
          >
            {stock.ticker}
          </div>
          <div>
            <div className={styles.stockName}>{stock.name}</div>
            <div className={styles.statsRow}>
              <span className={styles.stat}>Vol: {stock.volume}</span>
              <span className={styles.divider}>·</span>
              <span className={styles.stat}>Avg: {stock.avgVolume}</span>
              <span className={styles.divider}>·</span>
              <span className={styles.stat}>P/E: {stock.pe}</span>
              <span className={styles.divider}>·</span>
              <span className={styles.stat}>52W: {formatCurrency(stock.week52Low, 0)} – {formatCurrency(stock.week52High, 0)}</span>
            </div>
          </div>
        </div>
        <div className={styles.priceBlock}>
          <div className={`${styles.price} mono`}>{formatCurrency(stock.price)}</div>
          <div className={`${styles.change} mono ${up ? 'up' : 'down'}`}>
            {up ? '▲' : '▼'} {formatSign(stock.change)} ({formatPct(stock.changePct)})
          </div>
        </div>
      </div>

      {/* Range Buttons */}
      <div className={styles.rangeRow}>
        {RANGES.map((r) => (
          <button
            key={r}
            className={`${styles.rangeBtn} ${range === r ? styles.active : ''}`}
            onClick={() => setRange(r)}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className={styles.chartWrap}>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="gradUp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--green)" stopOpacity={0.25} />
                <stop offset="100%" stopColor="var(--green)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradDown" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--red)" stopOpacity={0.25} />
                <stop offset="100%" stopColor="var(--red)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 9, fill: 'var(--text3)', fontFamily: 'IBM Plex Mono' }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[minVal, maxVal]}
              orientation="right"
              tick={{ fontSize: 9, fill: 'var(--text3)', fontFamily: 'IBM Plex Mono' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => '$' + v.toFixed(0)}
              width={52}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={stock.prevClose} stroke="var(--text3)" strokeDasharray="4 4" strokeWidth={1} />
            <Area
              type="monotone"
              dataKey="price"
              stroke={color}
              strokeWidth={1.5}
              fill={`url(#${gradId})`}
              dot={false}
              animationDuration={500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.prevClose}>
        <span style={{ color: 'var(--text3)', fontSize: 9 }}>── Prev Close: {formatCurrency(stock.prevClose)}</span>
      </div>
    </div>
  )
}
