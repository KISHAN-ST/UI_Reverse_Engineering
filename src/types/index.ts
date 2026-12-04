export type CategorySlug =
  | 'smartphones'
  | 'laptops'
  | 'headphones'
  | 'smartwatches'
  | 'tablets'
  | 'accessories'

/** Which illustration the placeholder art renders until real photography is supplied. */
export type DeviceKind =
  | 'phone'
  | 'foldable'
  | 'laptop'
  | 'headphones'
  | 'earbuds'
  | 'watch'
  | 'tablet'
  | 'charger'
  | 'cable'
  | 'powerbank'
  | 'pencil'
  | 'mouse'
  | 'keyboard'
  | 'pcpart'

export interface HeroCopy {
  /** Ordered segments of the heading; `italic` / `bold` flag the emphasised words. */
  heading: { text: string; italic?: boolean; bold?: boolean; lineBreakAfter?: boolean }[]
  description: string
  cta: string
}

export interface Category {
  number: string
  slug: CategorySlug
  name: string
  /** Hero CTA arrow circle colour (hex; mirrors the --cat-* tokens). */
  accent: string
  /** Department card background (temporary, configurable). */
  cardBackground: string
  /** Department card foreground colour. */
  cardForeground: string
  hero: HeroCopy
  heroKind: DeviceKind
  heroFinish: string
}

export interface Product {
  id: string
  slug: string
  brand: string
  name: string
  /** 'pc-parts' = PC Builder components (kept out of the 24-device catalogue). */
  category: CategorySlug | 'pc-parts'
  kind: DeviceKind
  /** Placeholder finish colour used by the illustration. */
  finish: string
  price: number
  /** Struck-through "was" price. Currently a DEMONSTRATION value (see data/products.ts and docs/ASSUMPTIONS.md). */
  originalPrice?: number
  rating: number
  reviews: number
  /** Simulated stock count (local mock inventory). */
  stock: number
  tagline: string
  specs: { label: string; value: string }[]
  /** true = values supplied by the team's observations; false = demonstration data. */
  confirmed: boolean
}

export type FeaturedFilter = 'editors-pick' | 'trending' | 'just-landed'

export interface CartLine {
  productId: string
  quantity: number
}
