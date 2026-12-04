import { ArrowUpRight } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { productImages, spotlightImages } from '../../data/assets'
import { categoryBySlug } from '../../data/categories'
import { formatPrice } from '../../data/config'
import { productById, spotlightProductIds } from '../../data/products'
import type { Product } from '../../types'
import { useUiStore } from '../../store/useUiStore'
import { gsap, ScrollTrigger } from '../../utils/gsap'
import { ProductImage } from '../common/ProductImage'
import './Spotlight.css'

/**
 * Pinned horizontal scroll. The intro (eyebrow, title, copy) stays fixed on the left while
 * square, photo-filled product cards travel through the window on the right (team request).
 */
export function Spotlight() {
  const pinRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const setNavHidden = useUiStore((s) => s.setNavHidden)
  const items = spotlightProductIds.map(productById).filter((p): p is Product => Boolean(p))

  useLayoutEffect(() => {
    const pin = pinRef.current
    const track = trackRef.current
    if (!pin || !track) return

    const distance = () =>
      Math.max(0, track.scrollWidth - (viewportRef.current?.clientWidth ?? window.innerWidth))

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          // Hide the navbar for as long as the horizontal scroll is pinned.
          onToggle: (self) => setNavHidden(self.isActive),
        },
      })
      tl.to(track, { x: () => -distance(), ease: 'none' }, 0)
      // Purple progress lines (top and bottom) fill left → right with the scroll.
      tl.fromTo('.spotlight__progress-fill', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
    }, pin)

    // Re-measure once images and web fonts have loaded (track width can change).
    const refresh = () => ScrollTrigger.refresh()
    const imgs = Array.from(track.querySelectorAll('img'))
    imgs.forEach((img) => !img.complete && img.addEventListener('load', refresh, { once: true }))
    document.fonts?.ready.then(refresh).catch(() => {})
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      imgs.forEach((img) => img.removeEventListener('load', refresh))
      ctx.revert()
      setNavHidden(false)
    }
  }, [setNavHidden])

  return (
    <div className="spotlight-wrap">
      <section ref={pinRef} className="spotlight" aria-labelledby="spotlight-title" data-testid="spotlight">
        <div className="spotlight__progress spotlight__progress--top" aria-hidden="true">
          <span className="spotlight__progress-fill" data-testid="spotlight-progress" />
        </div>
        <div className="spotlight__progress spotlight__progress--bottom" aria-hidden="true">
          <span className="spotlight__progress-fill" />
        </div>
        <div className="spotlight__intro" data-testid="spotlight-intro">
          <span className="eyebrow">Spotlight</span>
          <h2 id="spotlight-title" className="spotlight__title">
            Built to be <em>held.</em>
          </h2>
          <p className="spotlight__copy">
            The devices our team reaches for first. Scroll to move through them: each opens with full specs and live
            stock.
          </p>
        </div>
        <div ref={viewportRef} className="spotlight__viewport">
          <div ref={trackRef} className="spotlight__track" data-testid="spotlight-track">
            {items.map((p, i) => {
              const cat = categoryBySlug(p.category)
              return (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="spot-card"
                  style={{ '--accent': cat?.accent } as React.CSSProperties}
                  data-testid="spotlight-card"
                >
                  <ProductImage
                    src={spotlightImages[p.id] ?? productImages[p.id]}
                    alt={p.name}
                    kind={p.kind}
                    finish={p.finish}
                    accent={cat?.accent}
                    className="spot-card__img"
                  />
                  <span className="spot-card__scrim" aria-hidden="true" />
                  <div className="spot-card__top">
                    <span className="spot-card__num tabular">{String(i + 1).padStart(2, '0')}</span>
                    <span className="spot-card__pill">{cat?.name}</span>
                  </div>
                  <div className="spot-card__info">
                    <small className="spot-card__brand">{p.brand}</small>
                    <h3 className="spot-card__name">{p.name}</h3>
                    <ul className="spot-card__specs">
                      {p.specs.slice(0, 3).map((sp) => (
                        <li key={sp.label}>{sp.value}</li>
                      ))}
                    </ul>
                    <div className="spot-card__foot">
                      <span className="spot-card__price tabular">{formatPrice(p.price)}</span>
                      <span className="spot-card__arrow" aria-hidden="true">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
