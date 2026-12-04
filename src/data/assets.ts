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
/**
 * Unsplash photos (free under the Unsplash License — see docs/IMAGE_CREDITS.md), hotlinked
 * from images.unsplash.com at a size suited to the card. They load on the deployed site and in
 * `npm run dev`; where outside images are blocked (e.g. the claude.ai preview frame) the
 * ProductImage fallback shows the local illustration instead.
 */
const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

const PHOTO = {
  iphone16: '1726828497839-5a9c238326b2', // Amanz — Apple iPhone 16
  iphone16ProMax: '1739617357263-634f94806fbe', // Thai Nguyen — iPhone 16 Pro Max White Titanium
  zFold: '1665057538408-08fa68442823', // Thai Nguyen — Samsung Galaxy Z Fold4 (closest available)
  macbookPro: '1606922342331-061cbb448a23', // Przemyslaw Marczynski — MacBook Pro on black surface
  sonyHeadphones: '1670032900406-4f6a11acf291', // Sunrise King — Sony WH-1000XM3
  earbuds: '1603898037474-82229ef4e00c', // Miguel Tomás — white earbuds
  appleWatch: '1633173544307-421083e5ae10', // Victor Larsen — Apple Watch on black
  ipadPro: '1544244015-0df4b3ffc6b0', // Francois Hoang — iPad Pro with Apple Pencil
  usbCable: '1603539444875-76e7684265f6', // Solen Feyissa — white USB-C cables
}

export const heroImages: Record<string, string | undefined> = {
  smartphones: unsplash(PHOTO.iphone16, 1000),
  laptops: unsplash(PHOTO.macbookPro, 1000),
  headphones: unsplash(PHOTO.sonyHeadphones, 1000),
  smartwatches: unsplash(PHOTO.appleWatch, 1000),
  tablets: unsplash(PHOTO.ipadPro, 1000),
  accessories: unsplash(PHOTO.usbCable, 1000),
}

export const departmentImages: Record<string, string | undefined> = {
  smartphones: undefined, // '/images/departments/department-smartphones.webp'
  laptops: undefined,
  headphones: undefined,
  smartwatches: undefined,
  tablets: undefined,
  accessories: undefined,
}

/** Products without an entry keep the drawn illustration. */
export const productImages: Record<string, string | undefined> = {
  'samsung-galaxy-z-fold-6': unsplash(PHOTO.zFold),
  'apple-iphone-16': unsplash(PHOTO.iphone16),
  'apple-ipad-pro-m4': unsplash(PHOTO.ipadPro),
  'apple-watch-series-10': unsplash(PHOTO.appleWatch),
  'apple-iphone-16-pro-max': unsplash(PHOTO.iphone16ProMax),
  'apple-macbook-pro-14-m4': unsplash(PHOTO.macbookPro),
  'sony-wh-1000xm5': unsplash(PHOTO.sonyHeadphones),
  'apple-airpods-pro-2': unsplash(PHOTO.earbuds),
  'belkin-usb-c-cable': unsplash(PHOTO.usbCable),
}

export const spotlightImages: Record<string, string | undefined> = {
  // '<product-id>': '/images/spotlight/<product-id>.webp'  (falls back to productImages)
}
