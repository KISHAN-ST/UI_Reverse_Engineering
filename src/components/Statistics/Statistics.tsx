import { stats } from '../../data/homeContent'
import './Statistics.css'

export function Statistics() {
  return (
    <section className="stats container container--bleed" aria-label="nexora in numbers">
      <dl className="stats__grid" data-testid="stats">
        {stats.map((s) => (
          <div key={s.label} className="stats__item">
            <dt className="stats__label">{s.label}</dt>
            <dd className="stats__value">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
