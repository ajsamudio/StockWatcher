import React from 'react'
import { TrendingUp, TrendingDown, DollarSign, BarChart2 } from 'lucide-react'
import { formatCurrency, formatLargeCurrency, formatPct, formatSign } from '../utils/finance.js'
import styles from './SummaryCards.module.css'

export default function SummaryCards({ stats }) {
  const cards = [
    {
      label: 'Portfolio Value',
      value: formatLargeCurrency(stats.totalValue),
      sub: `${formatSign(stats.dayGain)} today`,
      subClass: stats.dayGain >= 0 ? 'up' : 'down',
      accent: 'blue',
      icon: <DollarSign size={14} />,
    },
    {
      label: "Day's P&L",
      value: (stats.dayGain >= 0 ? '+' : '') + formatCurrency(stats.dayGain),
      sub: formatPct(stats.dayReturnPct) + ' return',
      subClass: stats.dayGain >= 0 ? 'up' : 'down',
      accent: stats.dayGain >= 0 ? 'green' : 'red',
      icon: stats.dayGain >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />,
    },
    {
      label: 'Total Return',
      value: (stats.totalReturn >= 0 ? '+' : '') + formatLargeCurrency(stats.totalReturn),
      sub: formatPct(stats.totalReturnPct) + ' all time',
      subClass: stats.totalReturn >= 0 ? 'up' : 'down',
      accent: 'amber',
      icon: <TrendingUp size={14} />,
    },
    {
      label: 'Positions',
      value: stats.positions,
      sub: `${stats.gainers} up · ${stats.losers} down`,
      subClass: 'muted',
      accent: 'purple',
      icon: <BarChart2 size={14} />,
    },
  ]

  return (
    <div className={styles.grid}>
      {cards.map((c) => (
        <div key={c.label} className={`${styles.card} ${styles[c.accent]}`}>
          <div className={styles.cardTop}>
            <span className={styles.label}>{c.label}</span>
            <span className={`${styles.icon} ${styles[c.accent + 'Icon']}`}>{c.icon}</span>
          </div>
          <div className={`${styles.value} mono`}>{c.value}</div>
          <div className={`${styles.sub} mono ${c.subClass}`}>{c.sub}</div>
        </div>
      ))}
    </div>
  )
}
