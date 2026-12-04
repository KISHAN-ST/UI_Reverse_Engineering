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
/** Team-supplied product shots in /public/images/products (bundled, so they work everywhere). */
const local = (id: string) => `${import.meta.env.BASE_URL}images/products/${id}.webp`

const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

const PHOTO = {
  zFold: '1665057538408-08fa68442823', // Thai Nguyen — Samsung Galaxy Z Fold4 (closest available)
  appleWatch: '1633173544307-421083e5ae10', // Victor Larsen — Apple Watch on black
  ipadPro: '1544244015-0df4b3ffc6b0', // Francois Hoang — iPad Pro with Apple Pencil
  usbCable: '1603539444875-76e7684265f6', // Solen Feyissa — white USB-C cables
}

export const heroImages: Record<string, string | undefined> = {
  smartphones: local('apple-iphone-16'),
  laptops: local('asus-zenbook-14-oled'),
  headphones: local('sony-wh-1000xm5'),
  smartwatches: unsplash(PHOTO.appleWatch, 1000),
  tablets: unsplash(PHOTO.ipadPro, 1000),
  accessories: unsplash(PHOTO.usbCable, 1000),
}

/** Shop-menu covers fill a square, so they favour higher-resolution shots. */
export const menuCoverImages: Record<string, string | undefined> = {
  ...heroImages,
  smartphones: local('apple-iphone-16-pro-max'),
}

/** Department bento covers (photo fills the card, text sits on a dark scrim). */
export const departmentImages: Record<string, string | undefined> = {
  smartphones: local('apple-iphone-16-pro-max'),
  laptops: local('apple-macbook-pro-14-m4'),
  headphones: local('sony-wh-1000xm5'),
  smartwatches: unsplash(PHOTO.appleWatch, 1000),
  tablets: unsplash(PHOTO.ipadPro, 1000),
  accessories: local('apple-airpods-pro-2'),
}

/** Products without an entry keep the drawn illustration. */
export const productImages: Record<string, string | undefined> = {
  // Team-supplied images (public/images/products)
  'apple-iphone-16': local('apple-iphone-16'),
  'apple-iphone-16-pro-max': local('apple-iphone-16-pro-max'),
  'samsung-galaxy-s24-ultra': local('samsung-galaxy-s24-ultra'),
  'google-pixel-9-pro': local('google-pixel-9-pro'),
  'oneplus-12': local('oneplus-12'),
  'apple-macbook-pro-14-m4': local('apple-macbook-pro-14-m4'),
  'asus-zenbook-14-oled': local('asus-zenbook-14-oled'),
  'apple-airpods-pro-2': local('apple-airpods-pro-2'),
  'sony-wh-1000xm5': local('sony-wh-1000xm5'),
  'sennheiser-momentum-4': local('sennheiser-momentum-4'),
  'samsung-galaxy-buds3-pro': local('samsung-galaxy-buds3-pro'),
  'bose-quietcomfort-ultra': local('bose-quietcomfort-ultra'),
  // Unsplash photos (no team image yet)
  'samsung-galaxy-z-fold-6': unsplash(PHOTO.zFold),
  'apple-ipad-pro-m4': unsplash(PHOTO.ipadPro),
  'apple-watch-series-10': unsplash(PHOTO.appleWatch),
  'belkin-usb-c-cable': unsplash(PHOTO.usbCable),
}

export const spotlightImages: Record<string, string | undefined> = {
  // '<product-id>': '/images/spotlight/<product-id>.webp'  (falls back to productImages)
}
