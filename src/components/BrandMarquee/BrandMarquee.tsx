import { Fragment } from 'react'
import { brands } from '../../data/homeContent'
import './BrandMarquee.css'

function Sequence({ hidden }: { hidden?: boolean }) {
  return (
    <div className="brands__seq" aria-hidden={hidden || undefined}>
      {brands.map((b) => (
        <Fragment key={b}>
          <span className="brands__name">{b}</span>
          <span className="brands__dot" aria-hidden="true" />
        </Fragment>
      ))}
    </div>
  )
}

/** Infinite brand strip of outlined names; hovering pauses it and fills the name under the pointer. */
export function BrandMarquee() {
  return (
    <section className="brands" aria-label="Brands we stock" data-testid="brand-marquee">
      <ul className="visually-hidden">
        {brands.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="brands__track">
        <Sequence />
        <Sequence hidden />
      </div>
    </section>
  )
}
