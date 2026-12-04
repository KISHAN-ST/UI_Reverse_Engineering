import { ProductCard } from '../components/FeaturedProducts/ProductCard'
import { PillCta } from '../components/common/PillCta'
import { productById } from '../data/products'
import { useShopStore } from '../store/useShopStore'
import type { Product } from '../types'
import './pages.css'

export function WishlistPage() {
  const ids = useShopStore((s) => s.wishlist)
  const list = ids.map(productById).filter((p): p is Product => Boolean(p))
  return (
    <section className="page container catalogue">
      <span className="eyebrow">Wishlist</span>
      <h1 className="page-title">
        Saved for <em>later</em>
      </h1>
      <p className="catalogue__count">
        {list.length} {list.length === 1 ? 'device' : 'devices'}
      </p>
      {list.length ? (
        <div className="catalogue__grid" data-testid="wishlist-grid">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <>
          <p className="page-lead">Tap the heart on any device to keep it here. Your wishlist is saved on this device.</p>
          <PillCta to="/shop">Browse devices</PillCta>
        </>
      )}
    </section>
  )
}
