import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useState } from 'react'
import { featuredCollections, featuredFilters, productById } from '../../data/products'
import type { FeaturedFilter, Product } from '../../types'
import { PillCta } from '../common/PillCta'
import { ProductCard } from './ProductCard'
import '../Departments/Departments.css'
import './FeaturedProducts.css'

export function FeaturedProducts() {
  const [filter, setFilter] = useState<FeaturedFilter>('editors-pick')
  const items = featuredCollections[filter].map(productById).filter((p): p is Product => Boolean(p))

  return (
    <section className="featured container container--bleed" aria-labelledby="featured-title">
      <div className="section-head">
        <div>
          <span className="eyebrow">The Edit</span>
          <h2 id="featured-title" className="section-title featured__title">
            What people are <em>actually</em> buying
          </h2>
        </div>
        <LayoutGroup id="featured-filters">
          <div className="filter-pills" role="tablist" aria-label="Filter featured products">
            {featuredFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`filter-pill ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
                data-testid={`filter-${f.id}`}
              >
                {filter === f.id ? (
                  <motion.span
                    layoutId="filter-pill-bg"
                    className="filter-pill__bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="filter-pill__label">{f.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>

      <div className="featured__grid" role="tabpanel" data-testid="featured-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((p, i) => (
            <motion.div
              key={`${filter}-${p.id}`}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="featured__cta">
        <PillCta to="/shop?filter=editors-pick">Editor's picks</PillCta>
      </div>
    </section>
  )
}
