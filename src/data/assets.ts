/**
 * Centralised image asset map.
 *
 * No product photography has been supplied yet, so every entry is `undefined` and the
 * UI renders a local SVG illustration (see components/common/DeviceArt.tsx) instead.
 *
 * To add real photography: drop the file into /public/images/<folder>/ using the
 * filename shown in the comment, then set the value to that path. No component
 * logic needs to change. If a file is missing at runtime, ProductImage falls back
 * to the illustration, so a broken-image icon is never shown.
 */
export const heroImages: Record<string, string | undefined> = {
  smartphones: undefined, // '/images/hero/hero-smartphones.webp'
  laptops: undefined, // '/images/hero/hero-laptops.webp'
  headphones: undefined, // '/images/hero/hero-headphones.webp'
  smartwatches: undefined, // '/images/hero/hero-smartwatches.webp'
  tablets: undefined, // '/images/hero/hero-tablets.webp'
  accessories: undefined, // '/images/hero/hero-accessories.webp'
}

export const departmentImages: Record<string, string | undefined> = {
  smartphones: undefined, // '/images/departments/department-smartphones.webp'
  laptops: undefined,
  headphones: undefined,
  smartwatches: undefined,
  tablets: undefined,
  accessories: undefined,
}

export const productImages: Record<string, string | undefined> = {
  'samsung-galaxy-z-fold-6': undefined, // '/images/products/samsung-galaxy-z-fold-6.webp'
  'apple-iphone-16': undefined, // '/images/products/apple-iphone-16.webp'
  'apple-ipad-pro-m4': undefined, // '/images/products/apple-ipad-pro-m4.webp'
  'apple-watch-series-10': undefined, // '/images/products/apple-watch-series-10.webp'
}

export const spotlightImages: Record<string, string | undefined> = {
  // '<product-id>': '/images/spotlight/<product-id>.webp'
}
