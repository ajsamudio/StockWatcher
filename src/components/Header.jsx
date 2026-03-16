import React, { useState, useEffect } from 'react'
import { Sun, Moon, Pause, Play, Activity } from 'lucide-react'
import styles from './Header.module.css'

export default function Header({ theme, onToggleTheme, paused, onTogglePause }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const h = String(now.getHours()).padStart(2, '0')
      const m = String(now.getMinutes()).padStart(2, '0')
      const s = String(now.getSeconds()).padStart(2, '0')
      setTime(`${h}:${m}:${s} EST`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <Activity size={16} strokeWidth={2.5} />
          STOCK<span>WATCHER</span>
        </div>
        <div className={styles.livePill}>
          <span className={paused ? styles.dotPaused : styles.dot} />
          <span>{paused ? 'PAUSED' : 'LIVE'}</span>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.clock}>{time}</div>

        <button
          className={styles.iconBtn}
          onClick={onTogglePause}
          title={paused ? 'Resume live prices' : 'Pause live prices'}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>

        <button
          className={styles.iconBtn}
          onClick={onToggleTheme}
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        </button>
      </div>
    </header>
  )
}
