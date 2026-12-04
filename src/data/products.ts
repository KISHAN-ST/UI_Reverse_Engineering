import type { CategorySlug, FeaturedFilter, Product } from '../types'
import { pcParts } from './pcParts'

/**
 * Centralised product dataset (Phase 1 — no backend).
 *
 * `confirmed: true`  → name, brand, price, rating and reviews were observed by the team.
 * `confirmed: false` → DEMONSTRATION data, added only so the catalogue matches the observed
 *                      department counts (6/2/5/2/2/7 = 24). Replace when the team supplies it.
 *
 * `stock` is simulated inventory. `specs` are demonstration spec sheets for every product.
 * No original (strikethrough) prices were observed, so none are set.
 */
const catalogue: Product[] = [
  // ── Smartphones (6) ─────────────────────────────────────────────
  {
    id: 'samsung-galaxy-z-fold-6',
    slug: 'samsung-galaxy-z-fold-6',
    brand: 'SAMSUNG',
    name: 'Samsung Galaxy Z Fold 6',
    category: 'smartphones',
    kind: 'foldable',
    finish: '#2f3542',
    price: 164999,
    rating: 4.7,
    reviews: 134,
    stock: 9,
    tagline: 'A phone that opens into a tablet.',
    specs: [
      { label: 'Display', value: '7.6" foldable main screen' },
      { label: 'Storage', value: '256 GB' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: true,
  },
  {
    id: 'apple-iphone-16',
    slug: 'apple-iphone-16',
    brand: 'APPLE',
    name: 'Apple iPhone 16',
    category: 'smartphones',
    kind: 'phone',
    finish: '#8fa7c9',
    price: 79900,
    rating: 4.7,
    reviews: 456,
    stock: 23,
    tagline: 'Camera Control, all-day battery.',
    specs: [
      { label: 'Display', value: '6.1" OLED' },
      { label: 'Storage', value: '128 GB' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: true,
  },
  {
    id: 'apple-iphone-16-pro-max',
    slug: 'apple-iphone-16-pro-max',
    brand: 'APPLE',
    name: 'Apple iPhone 16 Pro Max',
    category: 'smartphones',
    kind: 'phone',
    finish: '#b9a58c',
    price: 144900,
    rating: 4.8,
    reviews: 312,
    stock: 6,
    tagline: 'Titanium, with the biggest Pro display yet.',
    specs: [
      { label: 'Display', value: '6.9" OLED, 120 Hz' },
      { label: 'Storage', value: '256 GB' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'samsung-galaxy-s24-ultra',
    slug: 'samsung-galaxy-s24-ultra',
    brand: 'SAMSUNG',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'smartphones',
    kind: 'phone',
    finish: '#4a4b52',
    price: 129999,
    rating: 4.6,
    reviews: 288,
    stock: 11,
    tagline: 'Built-in S Pen and a 200 MP camera.',
    specs: [
      { label: 'Display', value: '6.8" AMOLED, 120 Hz' },
      { label: 'Storage', value: '256 GB' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'google-pixel-9-pro',
    slug: 'google-pixel-9-pro',
    brand: 'GOOGLE',
    name: 'Google Pixel 9 Pro',
    category: 'smartphones',
    kind: 'phone',
    finish: '#e9dfd3',
    price: 109999,
    rating: 4.5,
    reviews: 97,
    stock: 4,
    tagline: 'The camera that edits with you.',
    specs: [
      { label: 'Display', value: '6.3" OLED, 120 Hz' },
      { label: 'Storage', value: '256 GB' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'oneplus-12',
    slug: 'oneplus-12',
    brand: 'ONEPLUS',
    name: 'OnePlus 12',
    category: 'smartphones',
    kind: 'phone',
    finish: '#2e5e4e',
    price: 64999,
    rating: 4.5,
    reviews: 174,
    stock: 15,
    tagline: 'Fast charging, fast everything.',
    specs: [
      { label: 'Display', value: '6.82" AMOLED, 120 Hz' },
      { label: 'Storage', value: '256 GB' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },

  // ── Laptops (2) ─────────────────────────────────────────────────
  {
    id: 'apple-macbook-pro-14-m4',
    slug: 'apple-macbook-pro-14-m4',
    brand: 'APPLE',
    name: 'Apple MacBook Pro 14" M4',
    category: 'laptops',
    kind: 'laptop',
    finish: '#3a3b40',
    price: 169900,
    rating: 4.9,
    reviews: 158,
    stock: 7,
    tagline: 'Workstation power, backpack size.',
    specs: [
      { label: 'Chip', value: 'Apple M4' },
      { label: 'Memory', value: '16 GB unified' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'asus-zenbook-14-oled',
    slug: 'asus-zenbook-14-oled',
    brand: 'ASUS',
    name: 'ASUS Zenbook 14 OLED',
    category: 'laptops',
    kind: 'laptop',
    finish: '#5a6f8c',
    price: 96990,
    rating: 4.4,
    reviews: 66,
    stock: 10,
    tagline: 'An OLED canvas in a 1.2 kg shell.',
    specs: [
      { label: 'Display', value: '14" 3K OLED' },
      { label: 'Memory', value: '16 GB' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },

  // ── Headphones (5) ──────────────────────────────────────────────
  {
    id: 'sony-wh-1000xm5',
    slug: 'sony-wh-1000xm5',
    brand: 'SONY',
    name: 'Sony WH-1000XM5',
    category: 'headphones',
    kind: 'headphones',
    finish: '#26262a',
    price: 29990,
    rating: 4.7,
    reviews: 532,
    stock: 18,
    tagline: 'Industry-leading noise cancelling.',
    specs: [
      { label: 'Battery', value: 'Up to 30 hours' },
      { label: 'ANC', value: 'Adaptive' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'apple-airpods-pro-2',
    slug: 'apple-airpods-pro-2',
    brand: 'APPLE',
    name: 'Apple AirPods Pro 2',
    category: 'headphones',
    kind: 'earbuds',
    finish: '#f4f4f5',
    price: 24900,
    rating: 4.8,
    reviews: 801,
    stock: 30,
    tagline: 'Adaptive Audio, USB-C case.',
    specs: [
      { label: 'Battery', value: 'Up to 6 hours (30 with case)' },
      { label: 'ANC', value: 'Active, Adaptive' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'bose-quietcomfort-ultra',
    slug: 'bose-quietcomfort-ultra',
    brand: 'BOSE',
    name: 'Bose QuietComfort Ultra',
    category: 'headphones',
    kind: 'headphones',
    finish: '#d9d2c5',
    price: 35900,
    rating: 4.6,
    reviews: 221,
    stock: 8,
    tagline: 'Immersive audio, world-class quiet.',
    specs: [
      { label: 'Battery', value: 'Up to 24 hours' },
      { label: 'ANC', value: 'CustomTune' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'sennheiser-momentum-4',
    slug: 'sennheiser-momentum-4',
    brand: 'SENNHEISER',
    name: 'Sennheiser Momentum 4',
    category: 'headphones',
    kind: 'headphones',
    finish: '#3b3530',
    price: 29990,
    rating: 4.5,
    reviews: 143,
    stock: 5,
    tagline: '60-hour battery, audiophile tuning.',
    specs: [
      { label: 'Battery', value: 'Up to 60 hours' },
      { label: 'ANC', value: 'Adaptive' },
      { label: 'Warranty', value: '2 years manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'samsung-galaxy-buds3-pro',
    slug: 'samsung-galaxy-buds3-pro',
    brand: 'SAMSUNG',
    name: 'Samsung Galaxy Buds3 Pro',
    category: 'headphones',
    kind: 'earbuds',
    finish: '#c9ccd3',
    price: 19999,
    rating: 4.4,
    reviews: 119,
    stock: 14,
    tagline: 'Blade lights, intelligent ANC.',
    specs: [
      { label: 'Battery', value: 'Up to 6 hours (26 with case)' },
      { label: 'ANC', value: 'Intelligent' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },

  // ── Smartwatches (2) ────────────────────────────────────────────
  {
    id: 'apple-watch-series-10',
    slug: 'apple-watch-series-10',
    brand: 'APPLE',
    name: 'Apple Watch Series 10',
    category: 'smartwatches',
    kind: 'watch',
    finish: '#1c1c1f',
    price: 45900,
    rating: 4.8,
    reviews: 445,
    stock: 12,
    tagline: 'Thinnest Apple Watch, biggest display.',
    specs: [
      { label: 'Case', value: '46 mm aluminium' },
      { label: 'Sensors', value: 'ECG, SpO₂, temperature' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: true,
  },
  {
    id: 'samsung-galaxy-watch7',
    slug: 'samsung-galaxy-watch7',
    brand: 'SAMSUNG',
    name: 'Samsung Galaxy Watch7',
    category: 'smartwatches',
    kind: 'watch',
    finish: '#6b7a6f',
    price: 29999,
    rating: 4.4,
    reviews: 88,
    stock: 9,
    tagline: 'Health coaching on your wrist.',
    specs: [
      { label: 'Case', value: '44 mm aluminium' },
      { label: 'Sensors', value: 'BioActive sensor' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },

  // ── Tablets (2) ─────────────────────────────────────────────────
  {
    id: 'apple-ipad-pro-m4',
    slug: 'apple-ipad-pro-m4',
    brand: 'APPLE',
    name: 'iPad Pro M4 12.9"',
    category: 'tablets',
    kind: 'tablet',
    finish: '#4b4d55',
    price: 109900,
    rating: 4.9,
    reviews: 213,
    stock: 8,
    tagline: 'Impossibly thin. Outrageously fast.',
    specs: [
      { label: 'Chip', value: 'Apple M4' },
      { label: 'Display', value: 'Tandem OLED' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: true,
  },
  {
    id: 'samsung-galaxy-tab-s9',
    slug: 'samsung-galaxy-tab-s9',
    brand: 'SAMSUNG',
    name: 'Samsung Galaxy Tab S9',
    category: 'tablets',
    kind: 'tablet',
    finish: '#ccc4b8',
    price: 72999,
    rating: 4.5,
    reviews: 77,
    stock: 6,
    tagline: 'S Pen in the box, IP68 on the outside.',
    specs: [
      { label: 'Display', value: '11" Dynamic AMOLED 2X' },
      { label: 'Storage', value: '128 GB' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },

  // ── Accessories (7) ─────────────────────────────────────────────
  {
    id: 'apple-20w-usb-c-adapter',
    slug: 'apple-20w-usb-c-adapter',
    brand: 'APPLE',
    name: 'Apple 20W USB-C Power Adapter',
    category: 'accessories',
    kind: 'charger',
    finish: '#f4f4f5',
    price: 1900,
    rating: 4.6,
    reviews: 934,
    stock: 60,
    tagline: 'Fast charge, small brick.',
    specs: [
      { label: 'Output', value: '20 W USB-C PD' },
      { label: 'Cable', value: 'Not included' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'samsung-45w-charger',
    slug: 'samsung-45w-charger',
    brand: 'SAMSUNG',
    name: 'Samsung 45W Travel Adapter',
    category: 'accessories',
    kind: 'charger',
    finish: '#2a2a2d',
    price: 3499,
    rating: 4.5,
    reviews: 402,
    stock: 35,
    tagline: 'Super Fast Charging 2.0.',
    specs: [
      { label: 'Output', value: '45 W USB-C PPS' },
      { label: 'Cable', value: 'USB-C to C included' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'belkin-usb-c-cable',
    slug: 'belkin-usb-c-cable',
    brand: 'BELKIN',
    name: 'Belkin Braided USB-C Cable 2m',
    category: 'accessories',
    kind: 'cable',
    finish: '#ece9e4',
    price: 1799,
    rating: 4.6,
    reviews: 288,
    stock: 80,
    tagline: 'Braided, 100 W, built to last.',
    specs: [
      { label: 'Length', value: '2 m' },
      { label: 'Power', value: 'Up to 100 W' },
      { label: 'Warranty', value: '2 years manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'anker-737-power-bank',
    slug: 'anker-737-power-bank',
    brand: 'ANKER',
    name: 'Anker 737 Power Bank',
    category: 'accessories',
    kind: 'powerbank',
    finish: '#2b2d33',
    price: 8999,
    rating: 4.7,
    reviews: 516,
    stock: 22,
    tagline: '24,000 mAh with a smart display.',
    specs: [
      { label: 'Capacity', value: '24,000 mAh' },
      { label: 'Output', value: '140 W' },
      { label: 'Warranty', value: '18 months manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'apple-pencil-pro',
    slug: 'apple-pencil-pro',
    brand: 'APPLE',
    name: 'Apple Pencil Pro',
    category: 'accessories',
    kind: 'pencil',
    finish: '#f7f7f7',
    price: 11900,
    rating: 4.8,
    reviews: 190,
    stock: 16,
    tagline: 'Squeeze, roll, sketch.',
    specs: [
      { label: 'Works with', value: 'iPad Pro (M4), iPad Air (M2)' },
      { label: 'Charging', value: 'Magnetic' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'logitech-mx-master-3s',
    slug: 'logitech-mx-master-3s',
    brand: 'LOGITECH',
    name: 'Logitech MX Master 3S',
    category: 'accessories',
    kind: 'mouse',
    finish: '#3d3f45',
    price: 10995,
    rating: 4.8,
    reviews: 640,
    stock: 19,
    tagline: 'Quiet clicks, 8K DPI tracking.',
    specs: [
      { label: 'Sensor', value: '8000 DPI' },
      { label: 'Battery', value: 'Up to 70 days' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
  {
    id: 'apple-magic-keyboard',
    slug: 'apple-magic-keyboard',
    brand: 'APPLE',
    name: 'Apple Magic Keyboard',
    category: 'accessories',
    kind: 'keyboard',
    finish: '#f2f2f2',
    price: 9500,
    rating: 4.5,
    reviews: 205,
    stock: 3,
    tagline: 'Wireless, rechargeable, Touch ID.',
    specs: [
      { label: 'Connection', value: 'Bluetooth, USB-C' },
      { label: 'Layout', value: 'US English' },
      { label: 'Warranty', value: '1 year manufacturer' },
    ],
    confirmed: false,
  },
]

/** Catalogue products plus PC Builder parts (so parts can live in the cart). */
export const productById = (id: string | undefined) =>
  products.find((p) => p.id === id) ?? pcParts.find((p) => p.id === id)

/**
 * DEMONSTRATION list prices for the struck-through "was" price (team request).
 * Each is 8–18% above the selling price, varied per product and rounded to a
 * retail-looking figure. These are sample values, not observed MRPs.
 */
const demoListPrice = (p: Product) => {
  const seed = [...p.id].reduce((n, c) => n + c.charCodeAt(0), 0)
  const markup = 0.08 + (seed % 11) / 100
  const rounded = Math.ceil((p.price * (1 + markup)) / 100) * 100
  return p.price % 100 === 99 ? rounded - 1 : rounded
}

export const products: Product[] = catalogue.map((p) => ({
  ...p,
  originalPrice: p.originalPrice ?? demoListPrice(p),
}))

export const productsByCategory = (slug: CategorySlug) => products.filter((p) => p.category === slug)

export const categoryCount = (slug: CategorySlug) => productsByCategory(slug).length

/** Featured collections. Editor's pick = the four observed products (confirmed). */
export const featuredCollections: Record<FeaturedFilter, string[]> = {
  'editors-pick': ['samsung-galaxy-z-fold-6', 'apple-iphone-16', 'apple-ipad-pro-m4', 'apple-watch-series-10'],
  // DEMONSTRATION selections — the real Trending / Just landed sets are pending.
  trending: ['apple-airpods-pro-2', 'sony-wh-1000xm5', 'apple-iphone-16-pro-max', 'logitech-mx-master-3s'],
  'just-landed': ['google-pixel-9-pro', 'apple-macbook-pro-14-m4', 'samsung-galaxy-watch7', 'apple-pencil-pro'],
}

/** New in page collection — DEMONSTRATION selection (the team's view showed 5 items). */
export const newArrivalIds = [
  'google-pixel-9-pro',
  'apple-macbook-pro-14-m4',
  'samsung-galaxy-watch7',
  'samsung-galaxy-buds3-pro',
  'apple-pencil-pro',
  'samsung-galaxy-tab-s9',
]

export const featuredFilters: { id: FeaturedFilter; label: string }[] = [
  { id: 'editors-pick', label: "Editor's pick" },
  { id: 'trending', label: 'Trending' },
  { id: 'just-landed', label: 'Just landed' },
]

/** Spotlight gallery — DEMONSTRATION selection until the team supplies the real set. */
export const spotlightProductIds = [
  'samsung-galaxy-z-fold-6',
  'apple-macbook-pro-14-m4',
  'sony-wh-1000xm5',
  'apple-watch-series-10',
  'apple-ipad-pro-m4',
  'apple-iphone-16-pro-max',
]

export const searchProducts = (query: string) => {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const terms = q.split(/\s+/)
  return products.filter((p) => {
    const hay = `${p.brand} ${p.name} ${p.category}`.toLowerCase()
    return terms.every((t) => hay.includes(t))
  })
}
