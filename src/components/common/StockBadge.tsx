import './StockBadge.css'

/** Simulated live-stock indicator (local mock inventory). */
export function StockBadge({ stock, tone = 'light' }: { stock: number; tone?: 'light' | 'dark' }) {
  const state = stock <= 0 ? 'out' : stock <= 5 ? 'low' : 'in'
  const label = state === 'out' ? 'Out of stock' : state === 'low' ? `Only ${stock} left` : `In stock · ${stock}`
  return (
    <span className={`stock stock--${state} stock--${tone}`} data-testid="stock-badge">
      <span className="stock__dot" aria-hidden="true" />
      {label}
    </span>
  )
}
