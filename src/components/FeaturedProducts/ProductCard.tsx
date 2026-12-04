import { motion } from 'framer-motion'
import { Check, Heart, Plus, Star } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { productImages } from '../../data/assets'
import { categoryBySlug } from '../../data/categories'
import { formatPrice } from '../../data/config'
import { useShopStore } from '../../store/useShopStore'
import { useUiStore } from '../../store/useUiStore'
import type { Product } from '../../types'
import { ProductImage } from '../common/ProductImage'
import './ProductCard.css'

export function ProductCard({ product }: { product: Product }) {
  const wished = useShopStore((s) => s.wishlist.includes(product.id))
  const toggleWishlist = useShopStore((s) => s.toggleWishlist)
  const addToCart = useShopStore((s) => s.addToCart)
  const showToast = useUiStore((s) => s.showToast)
  const [added, setAdded] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const accent = categoryBySlug(product.category)?.accent

  useEffect(() => () => clearTimeout(timer.current), [])

  const onAdd = () => {
    addToCart(product.id)
    showToast(`${product.name} added to your bag`)
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="product-card" data-testid="product-card">
      <div className="product-card__media">
        <Link to={`/product/${product.id}`} className="product-card__img-link" aria-label={product.name}>
          <ProductImage
            src={productImages[product.id]}
            alt={product.name}
            kind={product.kind}
            finish={product.finish}
            accent={accent}
            className="product-card__img"
          />
        </Link>
        <motion.button
          type="button"
          className={`product-card__wish ${wished ? 'is-active' : ''}`}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          onClick={() => toggleWishlist(product.id)}
          whileTap={{ scale: 0.82 }}
          data-testid="wishlist-toggle"
        >
          <motion.span
            key={String(wished)}
            initial={{ scale: wished ? 0.4 : 1 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 600, damping: 15 }}
          >
            <Heart size={18} strokeWidth={1.9} fill={wished ? 'currentColor' : 'none'} />
          </motion.span>
        </motion.button>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__brand">{product.brand}</span>
          <span className="rating" aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
            <Star size={12} aria-hidden="true" />
            {product.rating.toFixed(1)}
            <span className="rating__count">({product.reviews})</span>
          </span>
        </div>
        <h3 className="product-card__name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="product-card__foot">
          <p className="product-card__price">
            {product.originalPrice ? (
              <s className="tabular" aria-label={`Was ${formatPrice(product.originalPrice)}`}>
                {formatPrice(product.originalPrice)}
              </s>
            ) : null}
            <span className="tabular">{formatPrice(product.price)}</span>
          </p>
          <button
            type="button"
            className={`add-btn ${added ? 'is-added' : ''}`}
            onClick={onAdd}
            aria-label={`Add ${product.name} to bag`}
            data-testid="add-to-cart"
          >
            {added ? <Check size={18} strokeWidth={2.4} aria-hidden="true" /> : <Plus size={18} strokeWidth={2.4} aria-hidden="true" />}
            <span className="add-btn__label">{added ? 'Added' : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
