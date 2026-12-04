import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { menuCoverImages } from '../../data/assets'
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
                <span className="shop-menu__text">
                  <span className="shop-menu__label">{c.name}</span>
                  <span className="shop-menu__desc">{c.hero.description}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <Link to="/shop" className="shop-menu__all">
          View all devices
        </Link>
      </div>

      <div className="shop-menu__preview" role="tabpanel" aria-label={`${cat.name} devices`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="shop-menu__cover-wrap"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Full-bleed cover (team request) with number, name and "Browse collection" over it. */}
            <Link
              to={`/shop/${cat.slug}`}
              className="shop-menu__cover"
              aria-label={`Browse ${cat.name} collection, ${total} devices`}
              data-testid="shop-menu-cover"
            >
              <ProductImage
                src={menuCoverImages[cat.slug]}
                alt=""
                kind={cat.heroKind}
                finish={cat.heroFinish}
                accent={cat.accent}
              />
              <span className="shop-menu__overlay">
                <span className="shop-menu__index tabular">
                  {cat.number}/{String(categories.length).padStart(2, '0')}
                </span>
                <strong className="shop-menu__name">{cat.name}</strong>
                <span className="shop-menu__browse" data-testid="shop-menu-go">
                  Browse collection <ArrowRight size={14} aria-hidden="true" />
                </span>
              </span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
