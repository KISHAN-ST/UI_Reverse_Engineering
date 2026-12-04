# Implementation report — nexora (Phase 1)

## Project overview

nexora is a premium, minimalist electronics store. This repository recreates its Phase 1 homepage: navbar, 3D hero ring, benefits marquee, scroll-reveal brand statement, statistics, departments bento grid, featured products, pinned horizontal Spotlight and the Launch Special banner. It also includes the working commerce flows those sections imply: search, cart, wishlist, catalogue and product detail. The source of truth was the team's written observations. The reference site was never scraped, inspected or automated.

## Technologies and tools

| Area | Choice |
|---|---|
| Framework | React 19 + TypeScript, Vite |
| Styling | Plain CSS per component + one `tokens.css` of custom properties (colours, type scale with `clamp()`, spacing, radii, motion) |
| Scroll animation | GSAP 3 + ScrollTrigger (brand reveal, Spotlight pin) |
| Interaction animation | Framer Motion (hero ring springs, hover float and parallax, department press, filter indicator, drawer, toasts) |
| Icons | Lucide React |
| Routing | React Router (SPA, Vercel rewrite) |
| State | Zustand with `persist` → localStorage (cart, wishlist) |
| QA | Playwright (system Chrome via `CHROME_PATH`), ESLint (typescript-eslint, react-hooks) |
| Font | Inter Variable (self-hosted via Fontsource, normal + italic) |

TypeScript is pinned to 5.9 because typescript-eslint does not yet support the TypeScript 7 that the current Vite template installs.

## Development steps

1. Scaffolded Vite + React + TS, replaced the template's oxlint with ESLint, and added the design tokens, global styles, data layer and stores.
2. Built the navbar (scroll-aware transparency, search, Shop dropdown, badges, mobile menu) and the cart drawer.
3. Built the 3D hero ring and its synced copy and category strip.
4. Built the marquee, brand statement, statistics, departments and featured products.
5. Built the Spotlight pinned horizontal scroll and the Launch Special with countdown and coupon.
6. Added the catalogue, product detail and wishlist pages and the Playwright suite, then fixed the issues the tests found.
7. Captured screenshots at six widths, wrote the docs and prepared the Vercel config.

Each milestone was committed and pushed separately (see `git log`).

## Key animation techniques

- **Hero ring.** Six cards are positioned purely in CSS: `rotateY(calc(var(--i) * 60deg)) translateZ(var(--ring-radius))` inside a `preserve-3d` ring under `perspective: 1700px`. The ring's `rotateY` is a Framer `useSpring` that follows a target motion value. Dragging writes to that target directly, so no React state changes per pointer move. On release the ring snaps to the nearest 60° step, nudged by flick velocity. Strip clicks rotate the shortest way round. Each card derives its opacity, brightness and parallax strength from `cos(angle)`, so the front card is crisp and back cards recede. Hover adds a looping float, a one-shot jiggle and pointer-driven tilt and shift springs.
- **Marquee.** Each row holds two identical sequences, and the track animates `translate3d(0 → −50%)` (or the reverse) linearly, which loops seamlessly with no JavaScript.
- **Brand statement.** Words are wrapped in spans and given one staggered GSAP `color` tween scrubbed by ScrollTrigger. Only colour changes, so there is zero layout shift, and scrubbing reverses naturally.
- **Department press.** On pointer-down the pointer position relative to the card centre is normalised to −1…1, giving `rotateY = x·9°`, `rotateX = −y·9°` and `translateZ(−26px)`. The pressed corner always moves away from the viewer. Pointer capture keeps the press alive while the corner tilts out from under the cursor. Release springs back, then navigates after 260 ms.
- **Add button.** Pure CSS: width, gap and label opacity transition on `.product-card:hover`, with a blue background on `.add-btn:hover`.
- **Spotlight.** The intro and cards live in one flex track. A ScrollTrigger pins the section and tweens `x` to `−(track.scrollWidth − innerWidth)` with `ease: 'none'`, `scrub: 1`, `invalidateOnRefresh` and a function-based `end`. It refreshes after fonts and images load, and `gsap.context().revert()` cleans up on unmount. The pinned element sits inside a React-owned wrapper so the pin-spacer never conflicts with React's DOM.

## Challenges

- **Pressed corner escaping the pointer.** The tilt moved the corner out from under the cursor, firing `pointerleave` and cancelling the press after about 300 ms. Fixed with `setPointerCapture`; a Playwright test now covers all four corners.
- **Verifying tilt direction.** Rather than reasoning about matrix element signs, the test places probes at each card corner and checks that the pressed corner renders smaller (further away) than the opposite one.
- **No photography.** A local SVG illustration system (`DeviceArt`) renders every product by device type and finish. A central asset map lets the real images drop in later with an automatic fallback.
- **Tooling drift.** The current Vite template ships oxlint and TypeScript 7. Both were swapped to match the required ESLint stack.

## Responsive design

The desktop layout is the primary target. The type scale uses `clamp()`.

- **Hero:** at 1024 px and below, the ring moves above the copy and shrinks, and the category strip scrolls horizontally with a fade mask.
- **Navbar:** at 1024 px and below, it collapses to logo, wishlist, cart and a menu button that opens a full-screen menu with search.
- **Statistics:** 4 columns become 2×2, with dividers adapted.
- **Departments:** below 900 px the bento becomes a 2-column grid.
- **Products:** 4 columns on desktop, 2 at 1024 px and below.
- **Launch banner:** stacks the countdown under the content.
- **Spotlight:** keeps the pinned horizontal behaviour on mobile, with wider cards.

Every width checked (1920, 1440, 1280, 1024, 768, 390) has 0 px horizontal overflow.

## Testing performed

- `npm run build`: passes (type-check + Vite build).
- `npm run lint`: 0 errors, 0 warnings.
- `npx playwright test` against `vite preview` at 1440×900 in Chrome: **36 passed**. Coverage includes:
  - section presence, no console errors, no broken images, no watermark
  - navbar transparency and scroll change
  - hero strip sync (label, heading, description, CTA, arrow colour, selected state) and ring drag
  - marquee directions and purple stars
  - word reveal and its reversal
  - statistics dividers
  - bento geometry, and the directional tilt for each of the four corners followed by navigation
  - filters, Add expand and blue hover, cart count
  - wishlist persistence after reload
  - cart quantity, subtotal and removal
  - search and Shop dropdown
  - Spotlight pin, intro exit, final card fully visible, release, no overflow
  - countdown ticking and coupon copy to the clipboard
  - Start Shopping navigation and product detail add-to-cart
  - no overflow and correct product-grid columns at 1920 / 1280 / 1024 / 768 / 390
- Screenshots of the recreation are in `screenshots/` (hero and full page at six widths, plus section close-ups).

## Remaining limitations

- Unsplash photos cover the hero and nine products (they need a normal web host; the claude.ai preview shows the illustrations). Fifteen products and the department cards still use illustrations or tints.
- 20 of the 24 products, the Trending/Just landed sets, the Spotlight set, stock levels, spec sheets and the countdown deadline are documented demonstration data.
- Sign in, PC Builder and checkout are placeholders.
- Vercel deployment was not performed from this environment because no authorised Vercel account or token was available. The repo is deploy-ready (`vercel.json` with SPA rewrite).
- Full-page screenshots compose the pinned Spotlight section unusually; this is a capture artefact, not a layout issue.
