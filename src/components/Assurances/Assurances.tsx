import { Headset, RotateCcw, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'
import './Assurances.css'

const items: { icon: LucideIcon; title: string }[] = [
  { icon: ShieldCheck, title: 'Sealed & genuine' },
  { icon: Truck, title: 'Express by default' },
  { icon: RotateCcw, title: '7-day replacement' },
  { icon: Headset, title: 'Humans on call' },
]

/** Rounded box split into four equal panels, each with a circled icon and its title beneath. */
export function Assurances() {
  return (
    <section className="assurances container container--bleed" aria-label="Our promises">
      <ul className="assurances__box" data-testid="assurances">
        {items.map(({ icon: Icon, title }) => (
          <li key={title} className="assurances__item">
            <span className="assurances__icon">
              <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="assurances__title">{title}</h3>
          </li>
        ))}
      </ul>
    </section>
  )
}
