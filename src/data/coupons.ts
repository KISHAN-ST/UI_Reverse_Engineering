export interface Coupon {
  code: string
  title: string
  description: string
  minOrder: number
  type: 'percent' | 'flat'
  value: number
}

/** Store promotions (copy from the team's notes). Applied client-side only; no payment in Phase 1. */
export const coupons: Coupon[] = [
  {
    code: 'NEXORA10',
    title: 'NEXORA Launch special',
    description: 'Get 10% off on your first order',
    minOrder: 5000,
    type: 'percent',
    value: 10,
  },
  {
    code: 'FLAT2000',
    title: 'Flat ₹2,000 off',
    description: 'Get flat ₹2,000 off on orders above ₹50,000',
    minOrder: 50000,
    type: 'flat',
    value: 2000,
  },
]

export const couponByCode = (code: string | null | undefined) =>
  coupons.find((c) => c.code === code?.trim().toUpperCase())

export const couponDiscount = (coupon: Coupon | undefined, subtotal: number) => {
  if (!coupon || subtotal < coupon.minOrder) return 0
  return coupon.type === 'percent' ? Math.round((subtotal * coupon.value) / 100) : Math.min(coupon.value, subtotal)
}
