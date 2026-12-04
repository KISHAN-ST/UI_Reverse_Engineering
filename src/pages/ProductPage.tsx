import { Heart, Minus, Plus, ShieldCheck, Star, Truck } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductImage } from '../components/common/ProductImage'
import { StockBadge } from '../components/common/StockBadge'
import { productImages } from '../data/assets'
import { categoryBySlug } from '../data/categories'
import { formatPrice } from '../data/config'
import { productById } from '../data/products'
import { useShopStore } from '../store/useShopStore'
import { useUiStore } from '../store/useUiStore'
import { NotFoundPage } from './NotFoundPage'
import './pages.css'

export function ProductPage() {
  const { id } = useParams()
  const product = productById(id)
  const [qty, setQty] = useState(1)
  const wished = useShopStore((s) => (product ? s.wishlist.includes(product.id) : false))
  const toggleWishlist = useShopStore((s) => s.toggleWishlist)
  const addToCart = useShopStore((s) => s.addToCart)
  const openCart = useUiStore((s) => s.openCart)

  if (!product) return <NotFoundPage />
  const cat = categoryBySlug(product.category)
  const soldOut = product.stock <= 0

  return (
    <article className="page container pdp">
      <nav className="crumbs" aria-label="Breadcrumb">
        {product.category === 'pc-parts' ? (
          <Link to="/pc-builder">PC Builder</Link>
        ) : (
          <>
            <Link to="/shop">Shop</Link> / <Link to={`/shop/${product.category}`}>{cat?.name}</Link>
          </>
        )}{' '}
        /{' '}
        <span aria-current="page">{product.name}</span>
      </nav>
      <div className="pdp__grid">
        <div className="pdp__media" style={{ '--accent': cat?.accent } as React.CSSProperties}>
          <ProductImage
            src={productImages[product.id]}
            alt={product.name}
            kind={product.kind}
            finish={product.finish}
            accent={cat?.accent}
            className="pdp__img"
            priority
          />
        </div>
        <div className="pdp__info">
          <span className="pdp__brand">{product.brand}</span>
          <h1 className="pdp__name">{product.name}</h1>
          <p className="rating">
            <Star size={14} aria-hidden="true" /> {product.rating.toFixed(1)} · {product.reviews} reviews
          </p>
          <p className="pdp__tagline">{product.tagline}</p>
          <p className="pdp__price tabular">
            {formatPrice(product.price)}
            {product.originalPrice ? <s>{formatPrice(product.originalPrice)}</s> : null}
          </p>
          <StockBadge stock={product.stock} />

          <div className="pdp__buy">
            <div className="qty qty--lg">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <Minus size={16} />
              </button>
              <span className="tabular" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={qty >= product.stock}
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              type="button"
              className="pdp__add"
              disabled={soldOut}
              onClick={() => {
                addToCart(product.id, qty)
                openCart()
              }}
              data-testid="pdp-add"
            >
              {soldOut ? 'Sold out' : 'Add to bag'}
            </button>
            <button
              type="button"
              className={`pdp__wish ${wished ? 'is-active' : ''}`}
              aria-pressed={wished}
              aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart size={20} fill={wished ? 'currentColor' : 'none'} />
            </button>
          </div>

          <ul className="pdp__perks">
            <li>
              <Truck size={18} aria-hidden="true" /> Ships in 24 hours · free express delivery over ₹5000
            </li>
            <li>
              <ShieldCheck size={18} aria-hidden="true" /> Sealed, with full manufacturer warranty · 7-day replacement
            </li>
          </ul>

          <h2 className="pdp__specs-title">Specifications</h2>
          <dl className="pdp__specs">
            {product.specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="pdp__note">
            Stock levels are simulated and spec sheets are demonstration data in this build.
            {product.confirmed ? '' : ' This product is a demonstration listing.'}
          </p>
        </div>
      </div>
    </article>
  )
}
