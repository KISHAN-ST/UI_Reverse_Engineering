import { Fragment } from 'react'
import { benefits } from '../../data/homeContent'
import { NinjaStar } from '../common/NinjaStar'
import './BenefitsMarquee.css'

/** One full copy of the sequence: statement, star, statement, star… */
function Sequence({ hidden }: { hidden?: boolean }) {
  return (
    <div className="marquee__seq" aria-hidden={hidden || undefined}>
      {benefits.map((b) => (
        <Fragment key={b}>
          <span className="marquee__item">{b}</span>
          <NinjaStar className="marquee__star" />
        </Fragment>
      ))}
    </div>
  )
}

function Row({ direction, tone }: { direction: 'left' | 'right'; tone: 'dark' | 'faded' }) {
  return (
    <div className={`marquee__row marquee__row--${tone}`} data-testid={`marquee-${direction}`}>
      {/* Two identical halves; the track moves exactly -50% for a seamless loop. */}
      <div className={`marquee__track marquee__track--${direction}`}>
        <Sequence hidden={tone === 'faded'} />
        <Sequence hidden />
      </div>
    </div>
  )
}

export function BenefitsMarquee() {
  return (
    <section className="marquee" aria-label="Why shop with nexora">
      <ul className="visually-hidden">
        {benefits.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <Row direction="left" tone="dark" />
      <Row direction="right" tone="faded" />
    </section>
  )
}
