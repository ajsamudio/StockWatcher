import { useState, useEffect, useCallback } from 'react'
import { INITIAL_STOCKS } from '../data/mockData.js'
import { tickPrice, calcPortfolioStats } from '../utils/finance.js'

export function useStocks() {
  const [stocks, setStocks] = useState(INITIAL_STOCKS)
  const [selectedId, setSelectedId] = useState('AAPL')
  const [paused, setPaused] = useState(false)

  // Live price tick every 2 seconds
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setStocks((prev) => prev.map(tickPrice))
    }, 2000)
    return () => clearInterval(id)
  }, [paused])

  const selectedStock = stocks.find((s) => s.id === selectedId) || stocks[0]
  const stats = calcPortfolioStats(stocks)

  const selectStock = useCallback((id) => setSelectedId(id), [])
  const togglePause = useCallback(() => setPaused((p) => !p), [])
  const addStock = useCallback((newStock) => {
    setStocks((prev) => [...prev, newStock])
    setSelectedId(newStock.id)
  }, [])
  const removeStock = useCallback((id) => {
    setStocks((prev) => {
      const next = prev.filter((s) => s.id !== id)
      return next
    })
    setSelectedId((prev) => (prev === id ? 'AAPL' : prev))
  }, [])

  return { stocks, selectedStock, stats, selectStock, paused, togglePause, addStock, removeStock }
}
