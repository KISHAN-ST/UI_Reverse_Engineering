/**
 * Site-wide configurable values.
 */

/**
 * Launch-offer countdown target.
 * DEMONSTRATION deadline — the official deadline has NOT been provided.
 * It is a fixed timestamp, so refreshing the page never restarts the countdown.
 */
export const OFFER_DEADLINE_ISO = '2026-12-31T23:59:59+05:30'

export const COUPON_CODE = 'NEXORA10'

/** Scroll distance (px) after which the homepage navbar turns white. */
export const NAV_SOLID_THRESHOLD = 24

export const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export const formatPrice = (value: number) => currency.format(value)
