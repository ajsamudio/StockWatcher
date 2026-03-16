// ─── NUMBER FORMATTING ──────────────────────────────────────────────────────

export function formatCurrency(value, decimals = 2) {
  return '$' + Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export function formatLargeCurrency(value) {
  if (value >= 1e12) return '$' + (value / 1e12).toFixed(2) + 'T'
  if (value >= 1e9)  return '$' + (value / 1e9).toFixed(2) + 'B'
  if (value >= 1e6)  return '$' + (value / 1e6).toFixed(2) + 'M'
  return formatCurrency(value)
}

export function formatPct(value, showSign = true) {
  const sign = showSign && value >= 0 ? '+' : ''
  return sign + value.toFixed(2) + '%'
}

export function formatSign(value, decimals = 2) {
  const sign = value >= 0 ? '+' : ''
  return sign + value.toFixed(decimals)
}

// ─── CHART DATA GENERATION ──────────────────────────────────────────────────

const RANGE_CONFIG = {
  '1D': { points: 78,  volatility: 0.003, label: (i) => `${9 + Math.floor(i * 6.5 / 78)}:${String(Math.floor((i * 390 / 78) % 60)).padStart(2,'0')}` },
  '1W': { points: 35,  volatility: 0.007, label: (i) => `Day ${i + 1}` },
  '1M': { points: 30,  volatility: 0.012, label: (i) => `${i + 1}` },
  '3M': { points: 63,  volatility: 0.018, label: (i) => `W${Math.floor(i / 5) + 1}` },
  '1Y': { points: 252, volatility: 0.022, label: (i) => `M${Math.floor(i / 21) + 1}` },
}

export function generateChartData(basePrice, changePct, range = '1D') {
  const { points, volatility } = RANGE_CONFIG[range] || RANGE_CONFIG['1D']
  const trending = changePct >= 0 ? 1 : -1
  const data = []
  const labels = []
  
  // Start from a slightly different price and trend toward current
  let price = basePrice * (1 - (Math.abs(changePct) / 100) * 0.8 * trending)

  for (let i = 0; i < points; i++) {
    const trendBias = (trending * 0.0004)
    const noise = (Math.random() - 0.48) * price * volatility
    price = Math.max(price + noise + (price * trendBias), 1)
    data.push(parseFloat(price.toFixed(2)))
    labels.push(RANGE_CONFIG[range].label(i))
  }

  // Snap last point to actual price
  data[data.length - 1] = basePrice
  return { data, labels }
}

// ─── SPARK DATA ─────────────────────────────────────────────────────────────

export function generateSparkData(changePct) {
  const up = changePct >= 0
  const points = 20
  const data = []
  let v = 50
  for (let i = 0; i < points; i++) {
    v += (Math.random() - (up ? 0.46 : 0.54)) * 3
    data.push(parseFloat(v.toFixed(1)))
  }
  return data
}

// ─── PRICE TICK SIMULATION ──────────────────────────────────────────────────

export function tickPrice(stock) {
  const move = (Math.random() - 0.489) * stock.price * 0.0008
  const newPrice = parseFloat((stock.price + move).toFixed(2))
  const newChange = parseFloat((stock.change + move).toFixed(2))
  const newChangePct = parseFloat(((newChange / stock.prevClose) * 100).toFixed(2))
  return { ...stock, price: newPrice, change: newChange, changePct: newChangePct }
}

// ─── PORTFOLIO CALCULATIONS ─────────────────────────────────────────────────

export function calcPortfolioStats(stocks) {
  let totalValue = 0
  let totalCost = 0
  let dayGain = 0

  stocks.forEach((s) => {
    const posValue = s.price * s.shares
    const posCost = s.avgCost * s.shares
    totalValue += posValue
    totalCost += posCost
    dayGain += s.change * s.shares
  })

  const totalReturn = totalValue - totalCost
  const totalReturnPct = (totalReturn / totalCost) * 100
  const dayReturnPct = (dayGain / (totalValue - dayGain)) * 100

  return {
    totalValue,
    totalCost,
    totalReturn,
    totalReturnPct,
    dayGain,
    dayReturnPct,
    positions: stocks.length,
    gainers: stocks.filter((s) => s.changePct >= 0).length,
    losers: stocks.filter((s) => s.changePct < 0).length,
  }
}
