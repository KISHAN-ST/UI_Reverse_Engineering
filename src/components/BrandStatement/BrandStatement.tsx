import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../utils/gsap'
import './BrandStatement.css'

/** Observed text, with its approximate desktop line breaks preserved (one entry per line). */
const LINES = [
  'We carry fewer devices than a marketplace- on',
  'purpose. Every one is sourced from the brand,',
  'checked against its serial, and shipped sealed',
  'with the full warranty. Less scrolling. More',
  'certainty.',
]

/**
 * Scroll-linked, word-by-word colour reveal (light grey → black).
 * Only `color` is animated, so there is no layout shift; scrubbing reverses on scroll-up.
 */
export function BrandStatement() {
  const ref = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-static')
      return
    }
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLSpanElement>('.statement__word')
      gsap.to(words, {
        color: '#111111',
        ease: 'none',
        stagger: 0.5,
        duration: 1,
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          end: 'bottom 38%',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  let wordIndex = 0
  return (
    <section className="statement container container--bleed" aria-labelledby="statement-label">
      <span id="statement-label" className="eyebrow statement__label">
        Why nexora
      </span>
      <p ref={ref} className="statement__text" data-testid="brand-statement">
        {LINES.map((line, li) => (
          <span key={li} className="statement__line">
            {line.split(' ').map((w) => {
              const i = wordIndex++
              return (
                <span key={i} className="statement__word" data-word={i}>
                  {w}{' '}
                </span>
              )
            })}
          </span>
        ))}
      </p>
    </section>
  )
}
