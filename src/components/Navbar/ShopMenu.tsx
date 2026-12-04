import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { heroImages } from '../../data/assets'
import { categories } from '../../data/categories'
import { productsByCategory } from '../../data/products'
import type { CategorySlug } from '../../types'
import { CategoryIcon } from '../common/CategoryIcon'
import { ProductImage } from '../common/ProductImage'

/**
 * Shop mega-menu: departments on the left; clicking (or hovering / focusing) one shows that
 * department's single cover image in a square preview on the right (team request).
 */
export function ShopMenu() {
  const [active, setActive] = useState<CategorySlug>(categories[0].slug)
  const cat = categories.find((c) => c.slug === active)!
  const total = productsByCategory(active).length

  return (
    <motion.div
      className="shop-menu"
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      style={{ '--menu-accent': cat.accent } as React.CSSProperties}
      data-testid="shop-menu"
    >
      <div className="shop-menu__side">
        <ul role="tablist" aria-label="Departments" aria-orientation="vertical">
          {categories.map((c) => (
            <li key={c.slug} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={c.slug === active}
                className={`shop-menu__item ${c.slug === active ? 'is-active' : ''}`}
                onClick={() => setActive(c.slug)}
                onMouseEnter={() => setActive(c.slug)}
                onFocus={() => setActive(c.slug)}
                data-testid={`shop-menu-${c.slug}`}
              >
                <span className="shop-menu__icon" style={{ color: c.accent }}>
                  <CategoryIcon slug={c.slug} size={18} />
                </span>
                <span className="shop-menu__num">{c.number}</span>
                {c.name}
              </button>
            </li>
          ))}
        </ul>
        <Link to="/shop" className="shop-menu__all">
          View all devices
        </Link>
      </div>

      <div className="shop-menu__preview" role="tabpanel" aria-label={`${cat.name} devices`}>
        <div className="shop-menu__head">
          <div>
            <span className="shop-menu__count">
              {total} {total === 1 ? 'device' : 'devices'}
            </span>
            <strong>{cat.name}</strong>
          </div>
          <Link to={`/shop/${cat.slug}`} className="shop-menu__go" data-testid="shop-menu-go">
            Shop all <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="shop-menu__cover-wrap"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to={`/shop/${cat.slug}`}
              className="shop-menu__cover"
              aria-label={`Shop ${cat.name}`}
              data-testid="shop-menu-cover"
            >
              <ProductImage
                src={heroImages[cat.slug]}
                alt={`${cat.name} cover`}
                kind={cat.heroKind}
                finish={cat.heroFinish}
                accent={cat.accent}
              />
              <span className="shop-menu__cover-tag">{cat.hero.description}</span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
