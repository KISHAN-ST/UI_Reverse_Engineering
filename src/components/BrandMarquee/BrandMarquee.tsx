import { Fragment } from 'react'
import { brands } from '../../data/homeContent'
import './BrandMarquee.css'

function Sequence({ hidden }: { hidden?: boolean }) {
  return (
    <div className="brands__seq" aria-hidden={hidden || undefined}>
      {brands.map((b, i) => (
        <Fragment key={b}>
          <span className={`brands__name ${i % 2 === 0 ? 'brands__name--outline' : 'brands__name--solid'}`}>{b}</span>
          <span className="brands__dot" aria-hidden="true" />
        </Fragment>
      ))}
    </div>
  )
}

/** Infinite brand strip: names alternate outlined / solid, separated by purple dots. */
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
