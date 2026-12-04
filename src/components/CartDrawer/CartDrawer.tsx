import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { productImages } from '../../data/assets'
import { categoryBySlug } from '../../data/categories'
import { formatPrice } from '../../data/config'
import { couponByCode, couponDiscount } from '../../data/coupons'
import { productById } from '../../data/products'
import { useShopStore } from '../../store/useShopStore'
import { useUiStore } from '../../store/useUiStore'
import { ProductImage } from '../common/ProductImage'
import './CartDrawer.css'

export function CartDrawer() {
  const open = useUiStore((s) => s.cartOpen)
  const close = useUiStore((s) => s.closeCart)
  const cart = useShopStore((s) => s.cart)
  const setQuantity = useShopStore((s) => s.setQuantity)
  const remove = useShopStore((s) => s.removeFromCart)
  const closeRef = useRef<HTMLButtonElement>(null)
  const couponCode = useShopStore((s) => s.coupon)
  const setCoupon = useShopStore((s) => s.setCoupon)
  const [codeInput, setCodeInput] = useState('')
  const [codeError, setCodeError] = useState('')

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close])

  const lines = cart
    .map((l) => ({ ...l, product: productById(l.productId) }))
    .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => Boolean(l.product))
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0)
  const coupon = couponByCode(couponCode)
  const discount = couponDiscount(coupon, subtotal)
  const belowMin = coupon && subtotal < coupon.minOrder

  const applyCode = (e: React.FormEvent) => {
    e.preventDefault()
    const c = couponByCode(codeInput)
    if (!c) {
      setCodeError('That code is not valid.')
      return
    }
    setCoupon(c.code)
    setCodeInput('')
    setCodeError('')
  }

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            className="cart-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            <header className="cart-drawer__head">
              <h2>
                Your <em>bag</em>
              </h2>
              <button ref={closeRef} type="button" className="cart-drawer__close" aria-label="Close bag" onClick={close}>
                <X size={20} />
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="cart-drawer__empty">
                <p>Your bag is empty.</p>
                <Link to="/shop" onClick={close} className="cart-drawer__shop">
                  Browse devices
                </Link>
              </div>
            ) : (
              <ul className="cart-drawer__list">
                {lines.map(({ product, quantity }) => (
                  <li key={product.id} className="cart-line" data-testid="cart-line">
                    <Link to={`/product/${product.id}`} onClick={close} className="cart-line__img">
                      <ProductImage
                        src={productImages[product.id]}
                        alt={product.name}
                        kind={product.kind}
                        finish={product.finish}
                        accent={categoryBySlug(product.category)?.accent}
                      />
                    </Link>
                    <div className="cart-line__info">
                      <small>{product.brand}</small>
                      <Link to={`/product/${product.id}`} onClick={close} className="cart-line__name">
                        {product.name}
                      </Link>
                      <span className="tabular cart-line__price">{formatPrice(product.price)}</span>
                      <div className="cart-line__controls">
                        <div className="qty">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${product.name}`}
                            onClick={() => setQuantity(product.id, quantity - 1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="tabular" aria-label="Quantity">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${product.name}`}
                            disabled={quantity >= product.stock}
                            onClick={() => setQuantity(product.id, quantity + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="cart-line__remove"
                          aria-label={`Remove ${product.name}`}
                          onClick={() => remove(product.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {lines.length > 0 ? (
              <footer className="cart-drawer__foot">
                {coupon ? (
                  <div className="cart-coupon__applied" data-testid="cart-coupon">
                    <span>
                      <strong>{coupon.code}</strong>
                      {belowMin ? ` · add ${formatPrice(coupon.minOrder - subtotal)} more to unlock` : ` · ${coupon.description}`}
                    </span>
                    <button type="button" onClick={() => setCoupon(null)} aria-label={`Remove code ${coupon.code}`}>
                      Remove
                    </button>
                  </div>
                ) : (
                  <form className="cart-coupon" onSubmit={applyCode}>
                    <input
                      value={codeInput}
                      onChange={(e) => {
                        setCodeInput(e.target.value)
                        setCodeError('')
                      }}
                      placeholder="Promo code"
                      aria-label="Promo code"
                      aria-invalid={Boolean(codeError)}
                      data-testid="cart-coupon-input"
                    />
                    <button type="submit" data-testid="cart-coupon-apply">
                      Apply
                    </button>
                  </form>
                )}
                {codeError ? <p className="cart-coupon__error">{codeError}</p> : null}
                <div className="cart-drawer__row">
                  <span>Subtotal</span>
                  <span className="tabular" data-testid="cart-subtotal">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                {discount ? (
                  <div className="cart-drawer__row cart-drawer__row--discount">
                    <span>Discount</span>
                    <span className="tabular" data-testid="cart-discount">
                      −{formatPrice(discount)}
                    </span>
                  </div>
                ) : null}
                <div className="cart-drawer__total">
                  <span>Total</span>
                  <strong className="tabular" data-testid="cart-total">
                    {formatPrice(subtotal - discount)}
                  </strong>
                </div>
                <p className="cart-drawer__note">Checkout is not part of Phase 1 — no payment is processed.</p>
                <button type="button" className="cart-drawer__checkout" disabled>
                  Checkout coming soon
                </button>
              </footer>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}
