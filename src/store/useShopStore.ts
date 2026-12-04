import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { CartLine } from '../types'
import { productById } from '../data/products'

interface ShopState {
  cart: CartLine[]
  wishlist: string[]
  /** Applied promo code (validated against data/coupons). */
  coupon: string | null
  setCoupon: (code: string | null) => void
  addToCart: (productId: string, quantity?: number) => void
  setQuantity: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
  toggleWishlist: (productId: string) => void
}

const maxQty = (productId: string) => Math.max(1, productById(productId)?.stock ?? 10)

/** Cart + wishlist, persisted to localStorage so both survive a refresh. */
export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      coupon: null,
      setCoupon: (coupon) => set({ coupon }),
      addToCart: (productId, quantity = 1) =>
        set((s) => {
          const existing = s.cart.find((l) => l.productId === productId)
          if (existing) {
            return {
              cart: s.cart.map((l) =>
                l.productId === productId
                  ? { ...l, quantity: Math.min(maxQty(productId), l.quantity + quantity) }
                  : l,
              ),
            }
          }
          return { cart: [...s.cart, { productId, quantity: Math.min(maxQty(productId), quantity) }] }
        }),
      setQuantity: (productId, quantity) =>
        set((s) => ({
          cart:
            quantity <= 0
              ? s.cart.filter((l) => l.productId !== productId)
              : s.cart.map((l) =>
                  l.productId === productId ? { ...l, quantity: Math.min(maxQty(productId), quantity) } : l,
                ),
        })),
      removeFromCart: (productId) => set((s) => ({ cart: s.cart.filter((l) => l.productId !== productId) })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (productId) =>
        set((s) => ({
          wishlist: s.wishlist.includes(productId)
            ? s.wishlist.filter((id) => id !== productId)
            : [...s.wishlist, productId],
        })),
    }),
    {
      name: 'nexora-shop',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist, coupon: s.coupon }),
    },
  ),
)

export const selectCartCount = (s: ShopState) => s.cart.reduce((n, l) => n + l.quantity, 0)
