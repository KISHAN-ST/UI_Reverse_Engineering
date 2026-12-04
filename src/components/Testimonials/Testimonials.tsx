import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { testimonials } from '../../data/homeContent'
import './Testimonials.css'

/** Customer quotes: pick a name on the left, the quote on the right swaps in. */
export function Testimonials() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section className="reviews container container--bleed" aria-labelledby="reviews-label" data-testid="testimonials">
      <div className="reviews__side">
        <span id="reviews-label" className="eyebrow">
          Customers
        </span>
        <ul className="reviews__list" role="tablist" aria-label="Customer stories">
          {testimonials.map((c, i) => (
            <li key={c.name} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls="review-panel"
                className={`reviews__person ${i === active ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
                data-testid={`review-tab-${i}`}
              >
                <span className="reviews__avatar" aria-hidden="true">
                  {c.initial}
                </span>
                <span className="reviews__name">{c.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="reviews__main" id="review-panel" role="tabpanel" aria-live="polite">
        <svg className="reviews__mark" viewBox="0 0 96 64" aria-hidden="true" focusable="false">
          {/* Outlined closing double quote ("99"): rounded block heads with tails curling down-left. */}
          {[0, 50].map((x) => (
            <path
              key={x}
              transform={`translate(${x} 0)`}
              d="M6 4 H36 Q42 4 42 10 V30 Q42 52 18 60 L14 52 Q27 46 28 36 H12 Q6 36 6 30 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          ))}
        </svg>
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={t.name}
            className="reviews__figure"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <blockquote className="reviews__quote" data-testid="review-quote">
              {t.quote}
            </blockquote>
            <figcaption className="reviews__cite">
              <strong>{t.name}</strong>
              <span>Bought {t.bought}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
    </section>
  )
}
