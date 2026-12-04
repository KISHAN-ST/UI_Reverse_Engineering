# Feature checklist — Phase 1

✅ done · 🟡 done with demonstration data or placeholder · ⏳ waiting on team input

## Navbar
- ✅ Black rounded-square "N" logo + lowercase "nexora" wordmark
- ✅ Shop ▾ mega-menu: six departments + square single cover image per department · New in · PC Builder · Offers
- ✅ ~232 px search bar with left magnifier; live results dropdown; Enter opens filtered catalogue
- ✅ Wishlist heart (count badge) · handbag cart (animated quantity badge) · black elliptical Sign in
- ✅ Transparent at the top of the homepage, smooth transition to white on scroll, fixed
- ✅ Mobile menu (≤1024 px) with search, departments and links

## Hero — 3D product ring
- ✅ Real 3D ring: `perspective` + `preserve-3d`, cards at `rotateY(i·60°) translateZ(R)`
- ✅ Spring-smoothed rotation (Framer Motion); drag with mouse or touch; flick-aware snap on release
- ✅ Hover: floating, gentle jiggle and cursor-responsive parallax (motion values, no per-move React state)
- ✅ All six categories: indicator, heading (italic/bold segments), description, CTA, arrow colour
- ✅ White elliptical CTA with coloured arrow circle + "Browse all 6 categories"
- ✅ Clickable category strip synced with the ring + "DRAG THE RING | SCROLL" hint
- ✅ Keyboard: ← / → rotate, Enter opens the category
- ✅ Timed auto-rotation every 4 s (team request), pausing after interaction
- ✅ Cursor near the top tilts the ring to a top view
- ✅ Animated space background (twinkling, drifting stars + shooting stars)
- ✅ Unsplash photography for the six hero cards and nine products (illustration fallback)

## Benefits marquee
- ✅ Two full-width rows, same size/weight; black row right→left, light-grey row left→right
- ✅ Purple four-pointed SVG star between every statement, in both rows
- ✅ Seamless infinite CSS loop, single-line, overflow hidden

## Brand statement
- ✅ Word-by-word grey→black colour reveal, scrubbed by GSAP ScrollTrigger, reverses on scroll-up
- ✅ No layout shift; desktop line breaks preserved; natural wrapping below 1024 px

## Statistics
- ✅ 24 / 6 / 24h / 7-day with labels, three thin vertical dividers, no cards or borders

## Departments
- ✅ Eyebrow, "Six aisles. *Nothing* filler." heading, purple aside
- ✅ CSS-Grid bento: card 1 spans cards 2 + 3 (including the gap); 4–6 in a row
- ✅ Glass icon circle (top-left), number (top-right), count + name (bottom-right)
- ✅ Directional press: the pressed corner tilts back (rotateX/rotateY/translateZ), spring return, then navigates
- 🟡 Card backgrounds are temporary tints; imagery pending

## Featured products
- ✅ "What people are *actually* buying" + three elliptical filters (one active, animated indicator)
- ✅ Four cards: image, wishlist heart, brand, rating (reviews), name, price, plus button
- ✅ Plus button expands to "Add" on card hover, turns blue with white text on direct hover
- ✅ Add updates the cart; heart toggles and persists across refresh
- ✅ Centred animated "Editor's picks" pill
- 🟡 Trending / Just landed use demonstration selections

## Spotlight
- ✅ Full-width black section; "Built to be *held.*" on one line on desktop; grey intro copy
- ✅ Intro and cards share ONE track; pinned with ScrollTrigger (`pin`, `scrub: 1`, `invalidateOnRefresh`)
- ✅ Travel = `track.scrollWidth − viewport width`, linear; intro leaves the viewport; releases after the last card
- ✅ Reverses on scroll-up; re-measures after fonts and images load; cleaned up on unmount; no page overflow
- ✅ Cards open the product detail page with simulated live stock
- 🟡 Spotlight product set is demonstration data

## Launch Special
- ✅ Dark-purple, strongly rounded banner; eyebrow, "10% off", italic "your first device.", description
- ✅ Dotted elliptical NEXORA10 coupon with a copy button (clipboard API + fallback, "Copied!" confirmation)
- ✅ Animated "Start Shopping" → catalogue
- ✅ Countdown: OFFER CLOSES IN, DAYS / HRS / MIN / SEC, ticks each second, leading zeros, tabular numerals, fixed deadline (survives refresh), stops at zero with an "ended" state
- 🟡 Deadline is a documented demonstration value

## Assurances box
- ✅ Rounded box, four equal panels with dividers, circled icon top-left, title below (2×2 below 900 px)

## Brand marquee
- ✅ Infinite strip, outlined/solid brand names alternating, purple dot separators, pause on hover

## Customers
- ✅ Eyebrow, avatar list with purple active state, outlined purple quote mark, quote + name + BOUGHT line, click to switch

## The Drop newsletter
- ✅ Two-column black band, purple eyebrow, white heading + grey italic line, bottom-border input, white circle arrow submit
- ✅ Email validation, inline error, confirmation state
- 🟡 No subscription backend (address not stored or sent)

## Footer
- ✅ Contact rows with purple icons, social icons, Shop / Account / Company columns, gradient wordmark, round arrow button
- 🟡 Social links and Profile/Orders/About/Contact/FAQ pages are placeholders

## New in page
- ✅ All collection / Explore catalogue / live result count
- ✅ Filter sidebar: categories, brand, price min–max, rating, Apply + Reset (staged)

## Offers page
- ✅ Deals & Promotions header, two offer cards with badge, min order, divider, code + copy button
- ✅ Newsletter + footer; codes NEXORA10 / FLAT2000 apply in the bag with min-order rules

## Functional
- ✅ Catalogue (all / department / search / collection), product detail, wishlist page
- ✅ Cart drawer: quantity +/− (capped at stock), remove, subtotal; persisted in localStorage
- ✅ PC Builder: 8 categories, 4 option cards each, live 3D case viewer with add-to-cart / zoom / rotate, build summary
- ✅ Sign in page: centred card, validation, show/hide, demo account (arjun@example.com / User@123) signs in → navbar "Hi, Arjun", sign out (no backend; password never stored)
- 🟡 PC parts catalogue is demo data

## Quality
- ✅ Responsive at 1920 / 1440 / 1280 / 1024 / 768 / 390 with 0 px horizontal overflow
- ✅ `prefers-reduced-motion` respected (marquee stops, reveal shows final state, springs snap)
- ✅ Semantic landmarks, labelled buttons, visible focus rings, keyboard support
- ✅ ESLint clean; production build passes; 37 Playwright tests pass
- ⏳ Vercel deployment needs an authorised account (see the implementation report)
