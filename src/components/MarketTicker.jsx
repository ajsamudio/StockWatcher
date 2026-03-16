import React from 'react'
import { MARKET_INDICES } from '../data/mockData.js'
import styles from './MarketTicker.module.css'

export default function MarketTicker() {
  return (
    <div className={styles.bar}>
      {MARKET_INDICES.map((idx) => (
        <div key={idx.label} className={styles.item}>
          <span className={styles.label}>{idx.label}</span>
          <span className={`${styles.value} mono`}>{idx.value}</span>
          <span className={`${styles.change} mono ${idx.up ? 'up' : 'down'}`}>
            {idx.change}
          </span>
        </div>
      ))}
    </div>
  )
}
