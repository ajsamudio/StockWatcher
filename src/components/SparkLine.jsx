import React, { useMemo } from 'react'

export function SparkLine({ data, up, width = 64, height = 28 }) {
  const path = useMemo(() => {
    if (!data || data.length < 2) return ''
    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1
    const scaleX = (i) => (i / (data.length - 1)) * width
    const scaleY = (v) => height - ((v - min) / range) * height
    return data
      .map((v, i) => `${i === 0 ? 'M' : 'L'}${scaleX(i).toFixed(1)},${scaleY(v).toFixed(1)}`)
      .join(' ')
  }, [data, width, height])

  const color = up ? 'var(--green)' : 'var(--red)'

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <path d={path} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
