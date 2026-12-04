import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MousePointer2 } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { categories } from '../../data/categories'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { HeroRing, type HeroRingHandle } from './HeroRing'
import { Starfield } from './Starfield'
import './Hero.css'

const TOTAL = String(categories.length).padStart(2, '0')
/** Timed auto-rotation (team request). Pauses after any interaction, off-screen and for reduced motion. */
const AUTOPLAY_MS = 4000
const RESUME_AFTER_MS = 7000

export function Hero() {
  const [active, setActive] = useState(0)
  const ringRef = useRef<HeroRingHandle>(null)
  const navigate = useNavigate()
  const reduced = usePrefersReducedMotion()
  const cat = categories[active]

  const openCategory = useCallback((i: number) => navigate(`/shop/${categories[i].slug}`), [navigate])
  const lastInteraction = useRef(0)
  const activeRef = useRef(active)
  useEffect(() => {
    activeRef.current = active
  }, [active])
  const sectionRef = useRef<HTMLElement>(null)
  const markInteraction = useCallback(() => {
    lastInteraction.current = Date.now()
  }, [])

  useEffect(() => {
    if (reduced) return
    let inView = true
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting))
    if (sectionRef.current) io.observe(sectionRef.current)
    const id = window.setInterval(() => {
      if (!inView || document.hidden) return
      if (Date.now() - lastInteraction.current < RESUME_AFTER_MS) return
      ringRef.current?.goTo((activeRef.current + 1) % categories.length)
    }, AUTOPLAY_MS)
    return () => {
      window.clearInterval(id)
      io.disconnect()
    }
  }, [reduced])

  const textMotion = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 28 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
      }

  return (
    <section
      ref={sectionRef}
      className="hero"
      aria-label="Featured categories"
      style={{ '--hero-accent': cat.accent } as React.CSSProperties}
      data-testid="hero"
    >
      <div className="hero__bg" aria-hidden="true" />
      <Starfield reducedMotion={reduced} />
      <div className="hero__grid container container--wide">
        <div className="hero__copy" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cat.slug}
              className="hero__copy-inner"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={{ animate: { transition: { staggerChildren: 0.06 } }, exit: { transition: { staggerChildren: 0.03 } } }}
            >
              <motion.p className="hero__indicator" variants={textMotion} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <span className="hero__indicator-num tabular" data-testid="hero-index">
                  {cat.number}
                  <span className="hero__indicator-total">/{TOTAL}</span>
                </span>
                <span className="hero__indicator-line" aria-hidden="true" />
                <span className="hero__indicator-label" data-testid="hero-label">
                  {cat.name.toUpperCase()}
                </span>
              </motion.p>

              <motion.h1
                className="hero__heading"
                variants={textMotion}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                data-testid="hero-heading"
              >
                {cat.hero.heading.map((seg, i) => (
                  <span key={i}>
                    <span className={`${seg.italic ? 'hero__em' : ''} ${seg.bold ? 'hero__strong' : ''}`}>{seg.text}</span>
                    {seg.lineBreakAfter ? <br /> : null}
                  </span>
                ))}
              </motion.h1>

              <motion.p
                className="hero__desc"
                variants={textMotion}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                data-testid="hero-desc"
              >
                {cat.hero.description}
              </motion.p>

              <motion.div className="hero__ctas" variants={textMotion} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                <Link to={`/shop/${cat.slug}`} className="hero-cta" data-testid="hero-cta">
                  <span>{cat.hero.cta}</span>
                  <span className="hero-cta__circle" style={{ background: cat.accent }} data-testid="hero-cta-circle">
                    <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
                  </span>
                </Link>
                <Link to="/shop" className="hero__browse">
                  Browse all {categories.length} categories
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hero__visual">
          <HeroRing
            ref={ringRef}
            active={active}
            onActiveChange={setActive}
            onOpenCategory={openCategory}
            reducedMotion={reduced}
            onInteract={markInteraction}
          />
        </div>
      </div>

      <div className="hero__strip container container--wide">
        <ul className="hero-strip" role="tablist" aria-label="Choose a category">
          {categories.map((c, i) => (
            <li key={c.slug} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`hero-strip__item ${i === active ? 'is-active' : ''}`}
                style={{ '--item-accent': c.accent } as React.CSSProperties}
                onClick={() => {
                  markInteraction()
                  ringRef.current?.goTo(i)
                }}
                data-testid={`hero-strip-${c.slug}`}
              >
                <span className="hero-strip__num tabular">{c.number}</span>
                <span className="hero-strip__name">{c.name}</span>
              </button>
            </li>
          ))}
          <li className="hero-strip__hint" aria-hidden="true">
            <MousePointer2 size={15} strokeWidth={1.6} />
            <span>DRAG THE RING</span>
            <span className="hero-strip__sep" />
            <span>SCROLL</span>
          </li>
        </ul>
      </div>
    </section>
  )
}
