# nexora — UI Reverse Engineering Challenge (Phase 1)

A recreation of **nexora**, a premium electronics store, built from human-written observations of the reference site. Phase 1 covers the homepage from the navbar down to the *Nexora Launch Special* banner. The supporting pages are cart drawer, catalogue, product detail and wishlist.

> No reference-site code, assets, URLs or network traffic were used. Every screen was built from the written spec.

## Stack

React 19 · Vite · TypeScript · CSS3 custom properties · GSAP + ScrollTrigger · Framer Motion · Lucide React · React Router · Zustand (persisted to localStorage) · Playwright · ESLint

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build on http://localhost:4173
npm run lint
```

### Tests and screenshots

```bash
npx playwright install chromium    # once; or set CHROME_PATH to a local Chrome
npm test                           # builds must exist: run `npm run build` first
npm run screenshots                # needs `npm run preview` running; writes to screenshots/
```

`CHROME_PATH=/path/to/chrome npm test` runs the suite against a locally installed Chrome. Tests only ever load the recreation (`vite preview`).

## Project structure

```
src/
  components/
    Navbar/ Hero/ BenefitsMarquee/ BrandStatement/ Statistics/
    Departments/ FeaturedProducts/ Spotlight/ LaunchOffer/ CartDrawer/
    common/          Logo, PillCta, ProductImage, DeviceArt, NinjaStar, StockBadge, Toast…
  pages/             HomePage, CataloguePage, ProductPage, WishlistPage, PlaceholderPage
  data/              categories, products (24), assets map, homepage copy, config
  store/             useShopStore (cart + wishlist, persisted), useUiStore
  hooks/             useCountdown, usePrefersReducedMotion
  styles/            tokens.css (all design values), global.css
tests/               Playwright specs
docs/                implementation report, assumptions, feature checklist
screenshots/         captures of the recreation at 1920–390 px
```

Each homepage section is an independent component, and `pages/HomePage.tsx` only composes them. That way the next phase can insert sections without touching existing ones.

## Swapping in real imagery

No product photography has been supplied yet, so a locally drawn SVG illustration (`DeviceArt`) renders everywhere. To use real images, put files in `public/images/{hero,departments,products,spotlight}/` and set their paths in `src/data/assets.ts`. No component changes are needed. If a mapped file is missing, the UI falls back to the illustration, so a broken image icon never appears.

## Deployment (Vercel)

`vercel.json` sets the Vite build, the `dist` output and an SPA rewrite, so deep links like `/shop/laptops` work. Import the GitHub repo in Vercel, or run `npx vercel --prod` with an authorised account.

## Docs

- [Implementation report](docs/IMPLEMENTATION_REPORT.md)
- [Assumptions](docs/ASSUMPTIONS.md)
- [Feature checklist](docs/FEATURE_CHECKLIST.md)
