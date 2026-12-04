import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { productImages } from '../../data/assets'
import { categories } from '../../data/categories'
import { formatPrice } from '../../data/config'
import { productsByCategory } from '../../data/products'
import type { CategorySlug } from '../../types'
import { CategoryIcon } from '../common/CategoryIcon'
import { ProductImage } from '../common/ProductImage'

/**
 * Shop mega-menu: departments on the left; clicking (or hovering / focusing) one shows its
 * devices with their images in a square preview on the right. Tiles open the product.
 */
export function ShopMenu() {
  const [active, setActive] = useState<CategorySlug>(categories[0].slug)
  const cat = categories.find((c) => c.slug === active)!
  const items = productsByCategory(active).slice(0, 4)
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
          <motion.ul
            key={active}
            className={`shop-menu__grid shop-menu__grid--${items.length}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            data-testid="shop-menu-grid"
          >
            {items.map((p) => (
              <li key={p.id}>
                <Link to={`/product/${p.id}`} className="shop-tile">
                  <span className="shop-tile__img">
                    <ProductImage
                      src={productImages[p.id]}
                      alt={p.name}
                      kind={p.kind}
                      finish={p.finish}
                      accent={cat.accent}
                    />
                  </span>
                  <span className="shop-tile__name">{p.name}</span>
                  <span className="shop-tile__price tabular">{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
