import { Headset, RotateCcw, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'
import './Assurances.css'

/** Descriptions are DEMONSTRATION copy written for the redesign (see docs/ASSUMPTIONS.md). */
const items: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ShieldCheck,
    title: 'Sealed & genuine',
    text: 'Brand-sourced stock with serials you can verify with the manufacturer.',
  },
  { icon: Truck, title: 'Express by default', text: 'Every order ships express, packed and dispatched within 24 hours.' },
  {
    icon: RotateCcw,
    title: '7-day replacement',
    text: 'Faulty or not as described? Swap it within 7 days of delivery.',
  },
  { icon: Headset, title: 'Humans on call', text: 'Real product specialists on phone and chat, not a bot queue.' },
]

/** Rounded box split into four equal panels, each with a circled icon and its title beneath. */
export function Assurances() {
  return (
    <section className="assurances container container--bleed" aria-label="Our promises">
      <ul className="assurances__box" data-testid="assurances">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="assurances__item">
            <span className="assurances__icon">
              <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="assurances__text">
              <h3 className="assurances__title">{title}</h3>
              <p className="assurances__desc">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
