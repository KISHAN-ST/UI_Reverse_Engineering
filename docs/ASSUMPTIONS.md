# Assumptions & unresolved details

These are minimal, reversible decisions made where the written spec left gaps. Every value lives in a config, data or token file so it can be corrected without touching component logic.

## Data

| Item | Assumption | Where to change |
|---|---|---|
| Products beyond the 4 observed | 20 **demonstration** products were added (`confirmed: false`) so the departments match the observed counts 6/2/5/2/2/7 = 24. Their names, prices, ratings and stock are mock data. | `src/data/products.ts` |
| Original (strikethrough) prices | None were observed, so none are set. The UI supports them via `originalPrice`. | `src/data/products.ts` |
| Trending / Just landed collections | Demonstration selections from the dataset. | `featuredCollections` in `products.ts` |
| Spotlight products | Demonstration selection of 6. | `spotlightProductIds` in `products.ts` |
| Stock levels | Simulated per product (`stock`). "Only N left" shows at ≤5. | `products.ts`, `StockBadge.tsx` |
| Spec sheets | Demonstration data for every product. This is stated on the product page. | `products.ts` |
| Countdown deadline | **Demonstration** fixed timestamp `2026-12-31T23:59:59+05:30`. It is not official. | `OFFER_DEADLINE_ISO` in `src/data/config.ts` |

## Copy

- *"Quite when you want it. Detail when you need it"* (Headphones) is kept exactly as observed, pending confirmation. It is probably "Quiet".
- *"marketplace- on purpose"* and *"them- each"* keep the observed hyphen-space. These may be em dashes on the reference site.
- Hero heading words not explicitly marked italic or bold ("The … that" in Accessories) are set bold.

## Visual estimates

- **Font:** Inter Variable, self-hosted via `@fontsource-variable/inter`. Italic emphasis uses Inter Italic at medium weight. If the reference uses a separate italic display face, swap `--font-italic` in `tokens.css`.
- **Hero background:** now a deep-space "universe" (team request, 4 Dec).
  - A dark navy-to-violet gradient with nebula glows tinted by the active category.
  - A canvas starfield: about 400 twinkling stars drifting at three depths, with slight parallax to the cursor, the brightest flaring with a small cross glint, and an occasional shooting star.
  - It pauses off-screen and in background tabs, and shows a still frame for reduced motion.
  - Hero text is white, and the navbar is light-on-dark while it's transparent over the hero.
- **Category accents:** purple `#8b5cf6`, blue `#2563eb`, yellow `#f5c518`, green `#22c55e`, pink `#ec4899`, sky `#38bdf8`.
- **Ring cards:** large soft white rounded cards (up to 500 px wide, also capped at 43vh so the front card always clears the strip), with the device art. Only the front card is fully visible; neighbours sit at about 37% opacity and the cards behind stay faintly visible at about 18% (team request). A 2 px border and glow take the active category colour and change with it (team request).
- **Hero/nav layout (team request):** full-width with a normal gutter, so the copy hugs the left edge on wide screens. The heading is capped at 5.6vw and the ring nudged right, so the copy never overlaps the ring (checked at 1100–1920 px for every category). Back-facing cards are dimmed rather than hidden, so the ring reads as a ring.
- **Department card backgrounds:** temporary soft category-tinted gradients (marked *not confirmed* in the spec). No department imagery yet.
- **Featured "Editor's picks" CTA:** a black pill with a shimmer sweep and a purple fill on hover (the exact animation is unconfirmed).
- **"Start Shopping":** the same pill treatment in its light variant.
- **Marquee speed:** 38 s per loop (`--marquee-duration`).
- **"DRAG THE RING | SCROLL":** treated as a hint only. Mouse-wheel scrolling is not hijacked to rotate the ring.
- **Timed rotation (team request, 4 Dec):** the ring advances to the next category every 4 s. It backs off for 7 s after any drag, key press or strip click, and stops off-screen, in background tabs and for reduced motion.
- **Top view (team request):** moving the cursor into the upper part of the ring area tips the ring toward a top-down view (up to −36°, eased, slightly scaled down to fit). Moving down or leaving returns it to eye level.
- **Spotlight cards:** dark rounded cards with brand, name, price, live-stock badge and an arrow button. Each opens the product detail page.

## Routes without a spec

- **Sign in (team spec, 4 Dec):** a centred card with the logo, "Welcome back", "Sign in to your nexora account", an email field, a password field (with a show/hide toggle) and a Sign in button, plus "Forgot password?" and "Create an account" links.
  - Below the button: "Don't have an account? **Create an account**" (link in purple), then a dashed **demo user** box: arjun@example.com | Pass: User@123. Clicking the box fills the form.
  - There's **no backend**. Only that published demo account signs in, checked in the browser. The navbar then shows "Hi, Arjun", and the sign-in page offers Sign out. Other credentials get an "incorrect" message. Only the demo user's name and email are kept on the device; the password is never stored or sent.
- **PC Builder (team spec, 4 Dec):** "—— CUSTOM PC" eyebrow and the heading "Build your PC". The page has three columns:
  - **Left:** the eight component categories (Processor, Motherboard, Memory, Graphics card, Cooler, Power supply, Case, Storage), each showing its current pick.
  - **Middle:** four rectangular option cards for the active category. Each card has the brand in purple top-left, the model name, a spec line, the price bold at bottom-left and "N left" at bottom-right. Picking a part selects it and moves on to the next empty category.
  - **Right:** a 3D case viewer (CSS box) whose interior lights up as parts are chosen, with controls top-right: Add to cart (adds every chosen part), + zoom, − zoom, rotate (45° steps).
  - **Below the viewer (team spec):**
    1. **Open up** slider: an exploded view. Each part slides away from the board in its own direction, and the case scales down to keep everything in frame.
    2. **Power use** meter: estimated draw vs the PSU rating, turning amber/red above 80%.
    3. **Parts** list.
    4. **Build adjustments.** Not defined by the team, so implemented as optional services (assembly & testing, cable management & RGB, OS setup, 3-year warranty). Demo pricing; they go into the cart with the build.
    5. **Price** breakdown (parts + adjustments = total).
    6. A full-width **Add to cart**.
    7. **Start again**, which clears the build, adjustments, zoom, rotation and open-up.
  - Brands "Vertex"/"Corex" and the "Vertex V5 8600 · 6 cores · Socket V7 · 65W · 60 left" card come from the team's notes. **All other parts, specs, prices and stock are fictional demo data.** The build is saved on the device.
- **New in** links to the catalogue filtered to the *Just landed* collection.
- **Offers** scrolls to the Launch Special banner (`/#offers`).
- **Checkout** is disabled. No payment or personal data is collected.

## Assurances box (added after the Launch Special, per team request)

- One rounded box split into four equal panels: *Sealed & genuine*, *Express by default*, *7-day replacement*, *Humans on call*.
- Icons (assumed): shield-check, truck, rotate-ccw, headset, each in a white circle top-left. Titles sit straight below the icons.
- No sub-copy was given, so none was invented. Background is the light surface grey with thin dividers.

## Live-review changes (team requests, 4 Dec)

- **Why nexora** eyebrow added to the left of the brand statement, at the far-left edge (aligned with THE DEPARTMENTS) and on the same baseline as "We carry…" at 1280 px and above. It sits above the paragraph on narrower screens. The statistics row also runs full width. The statement type was reduced slightly so the observed line breaks still fit.
- **Statistics:** a full-width top rule, with the three dividers starting on it.
- **Departments, Featured, Launch Special, Assurances:** run nearly edge to edge with a 12 px inset (`--edge` in `tokens.css`; set it to 0 for literally no space). The department aside is now grey and right-aligned.
- **The Edit** eyebrow added above "What people are actually buying".
- **Launch Special:** background lightened from the darkest purple to `#4c1d95` (`--offer-bg`).
- **Departments:** cards also ease backward on hover (5°, −14px), leaning away under the cursor; a click presses deeper (9°, −26px) before navigating.
- **Spotlight:** the navbar slides away while the horizontal scroll is pinned. Purple progress lines at the top and bottom fill left to right with scroll progress. The cards are square, and shorter (up to 520px, about 58% of the viewport height) and centred vertically.

- **Hero ring:** bigger cards, plus a circular floor under the ring (a flat disc in the ring's 3D space, with a dot under each card) that rotates with it.

## Brand marquee and Customers (added from screenshots, 4 Dec)

- **Brand strip:** one infinite row, right to left, with huge heavy brand names alternating outlined (grey stroke) and solid black, separated by purple dots. It pauses on hover, and outlined names fill on hover. Observed names: OnePlus, Bose and "De…", assumed to be Dell. The rest of the loop (Apple, Samsung, Sony, Google, Sennheiser, ASUS, Logitech, Anker) comes from stocked brands.
- **Customers:** a "—— CUSTOMERS" eyebrow, three people with initial avatars (the active one has a purple circle and bold name), and an outlined purple "99" quote mark, the quote, and the name with "BOUGHT …". Clicking a person swaps the quote. There is no auto-rotation, because none was confirmed.
- **Quotes:** transcribed exactly as observed, including "overskill", "didnt" and "--". They are the fictional store's demo copy, not real reviews.

## The Drop newsletter and footer (added from screenshot, 4 Dec)

- **The Drop:** black two-column band with a purple "THE DROP" eyebrow, the bold white heading "One email a week.", and "Only when it's worth it." in faded grey italic. The email field has only a long bottom border, with a white circular submit button holding a black arrow, and the observed helper text below.
  - The email is validated in the browser. A valid address shows a confirmation and an invalid one shows an inline error.
  - **No subscription service is connected and the address is not stored or sent anywhere.**
- **Footer:** the same black continues from the newsletter.
  - Contact rows with purple icons: NEXORA HQ, Koramangala, Bangalore 560034 · +91 1800-NEXORA · support@nexora.com.
  - Four white outline social icons, drawn locally because Lucide removed brand icons. They don't link anywhere yet, because no accounts were given.
  - SHOP, ACCOUNT and COMPANY columns. The six departments link to the catalogue, Wishlist goes to the wishlist, Cart opens the bag, Sign in goes to its placeholder, and Offers scrolls to the banner.
  - Profile, Orders, Create account, About, Contact and FAQ open minimal placeholder pages at `/info/...`.
- **Wordmark:** a giant lowercase "nexora" with a light-to-dark grey gradient, about 92% of the width, plus a small round arrow button overlapping its bottom edge.
  - The arrow points down, as observed. Its behaviour wasn't specified, so it scrolls back to the top and flips to point up on hover.
- The footer appears on every page.

## New in page (team spec, 4 Dec)

- `/new-in` (navbar "New in") has the "—— ALL COLLECTION" eyebrow, an "Explore catalogue" heading and "Showing X of Y premium electronics".
- **Left sidebar:** Filter + Reset, Categories (checkboxes with counts), Brand, Price range (₹ Min / ₹ Max, validated), Customer rating (4.5 stars & above / 4 stars & above / all ratings), and Apply filters. Selectors are round (checkbox and radio), and the Min/Max boxes are white. The site pins `color-scheme: light`, so dark-mode browsers do not darken form controls.
- Filters are **staged**: nothing changes until Apply. The button highlights when there are unapplied changes. On mobile the sidebar folds behind a "Filters" button.
- The collection is five demonstration items (the team's view showed "5 of 5"): Pixel 9 Pro, MacBook Pro 14" M4, Galaxy Watch7, Galaxy Buds3 Pro and Apple Pencil Pro.

## Offers page (team spec, 4 Dec)

- `/offers` (the navbar and footer "Offers" links now go here) has a centred bold "Deals & Promotions" title, a small grey subtitle, then two rounded offer cards.
- Each card has a purple "Special offer" badge with an icon at the top right, the title, the description, "Minimum order: ₹…", a divider, then the code in a dashed box with a "Copy code" button to its right. The button confirms with "Copied".
  - **Card 1:** NEXORA Launch special · Get 10% off on your first order · minimum ₹5,000 · NEXORA10.
  - **Card 2:** Flat ₹2,000 off · Get flat ₹2,000 off on orders above ₹50,000 · minimum ₹50,000 · **FLAT2000**. The note said "flat200"; I read it as FLAT2000 to match the offer.
- The page ends with The Drop newsletter and the footer, as on the homepage.
- **Codes work in the bag.** A promo-code field validates the code, shows the discount and total, and shows how much more is needed below the minimum. No payment is taken.

## Shop menu (team request, 4 Dec)

- The Shop dropdown is a larger panel: the six departments on the left, and a **square preview** on the right.
- Clicking, hovering or focusing a department fills the right panel with **one full-bleed cover image** (team request). It's overlaid at the bottom with "01/06", the department name in a squeezed heavy face (Inter Tight 900, tight tracking), and "Browse collection →" as small grey text. The left list has no numbers; each department shows its tagline in small grey text under the name. The whole cover opens the department. Smartphones uses the sharper iPhone 16 Pro Max shot for this cover.

## Team product images (4 Dec)

- The team's 12 product images are bundled locally (see `docs/IMAGE_CREDITS.md`). Cut-outs are fitted whole (`object-fit: contain`), and their white background blends into the light cards. On the black Spotlight they sit on a light panel.
- The hero's Smartphones, Laptops and Headphones cards use them. The Laptops card uses the Zenbook shot, whose resolution is better than the small MacBook image.

## Sign-in theme

- Light purple and white (team request): lavender gradient background, white card with a lavender border and glow, a soft lavender field fill, a light-purple Sign in button with deep-purple text, a dark-purple heading, and only the N icon (no wordmark) above the title.

## Product photography (team request, 4 Dec)

- Nine products and all six hero categories use Unsplash photos hotlinked from `images.unsplash.com` (credits in `docs/IMAGE_CREDITS.md`). Photos fill their card (`object-fit: cover`).
- Where there's no exact free photo, the closest model is used: Z Fold4 for Z Fold 6, and WH-1000XM3 for WH-1000XM5.
- The other 15 products keep the drawn illustration.
- Any blocked or failed photo (including in the claude.ai preview frame, which forbids outside images) falls back to the illustration automatically.

## Not included (per instructions)

- No TEAM-001 watermark or timestamp background.
- Sections after the Launch Special are only those the team supplied: Assurances, brand strip, Customers, The Drop and the footer.

## Team-requested tweaks (4 Dec 2026)

- **PC Builder:** the panel under the viewer is white. Power use is a plain per-part wattage list with one sentence explaining the draw against the chosen power supply; there's no meter. Chosen categories show a small green tick in the top-right corner (no numbered circles). Wattages are sample estimates, not manufacturer TDP figures.
- **Navbar off the homepage:** on every page except `/`, the navbar tucks away once you scroll past ~80px, and a thin purple progress line at the top shows how far down the page you are. It comes back when you return to the top.
- **Departments bento:** cards use product photos with a dark scrim and white text. Smartwatches and Tablets use hotlinked Unsplash photos; where those are blocked (the claude.ai preview), those two cards keep their pastel gradient.
- **Offers:** the "Special offer" tag uses a tag icon and sits top-left; "Copy code" is a purple button aligned right.
- **Shop menu:** "View all devices" was removed; cover titles scale to fit the cover.
- **Struck-through "was" prices:** every product shows a small struck-through list price above the bold selling price. These are DEMONSTRATION values (8–18% above the selling price, generated in `data/products.ts`), not observed MRPs.
- **Why nexora + stats:** the statement now sits on the same 4-column grid as the stats row (label in column 1, text from column 2), and the stats row has rules above and below.
- **Spotlight:** the title and copy form a fixed header while the square cards, now sized to fill the remaining height, slide underneath.
- **Departments:** names are left-aligned with an uppercase "6 DEVICES" count above.
- **Footer:** the bottom row reads "© 2026 Nexora Technologies Pvt Ltd" on the left, with a small grey "Back to top ↑" link on the right in place of the round button. "Nexora Technologies Pvt Ltd" is the fictional brand's company name.
- **Custom cursor:** on mouse and trackpad devices the pointer is a purple ring with a purple dot. Over anything that opens a product or department it grows into a filled purple circle reading "Explore". Touch devices keep the system default, and text fields keep the text caret.
- **Bag icon:** the navbar uses the rectangular shopping-bag icon.
- **Hero ring:** a single floor circle with no rim dots; each card casts a faint half reflection (`-webkit-box-reflect`, so Chromium/Safari only, while Firefox simply shows no reflection); cards are 1.3× taller than wide.
- **Hero ring (round 2):** the ring cards carry no number or name label; cards drift gently at rest and bob more when hovered; a large outlined "nexora" (stroke only, low opacity) sits on the floor behind the ring; autoplay runs one timer per slide, and the active strip item shows a loader bar that fills over the 4 s before the switch (paused while the visitor drags or clicks, resuming 7 s later).
- **Spotlight (round 3):** the intro (eyebrow, "Built to be *held.*", grey copy) is fixed on the left. Square cards on the right are filled edge to edge with the product photo, with the number top-left, the category in a pill top-right, and brand, bold name, spec pills and price at the bottom. Each card has a white arrow circle that turns purple on hover or press.
- **Shop menu → New in:** clicking a department opens `/new-in?category=<slug>` with that category ticked and applied. To give Tablets a result, the demo "New in" list now includes the Galaxy Tab S9 (6 items).
- **Hero ring (round 3):** the ring radius was widened so the six cards read as a circle rather than a hexagon. The ring is pushed back in depth to keep the front card's size, and sits slightly further left.
- **Stats:** each stat is centered in its column, the row sits inside the page gutters, and it has only a top rule.
- **Assurances:** icons are black, and each title has a one-line description beneath it. The descriptions are DEMONSTRATION copy written for the redesign; the 24 h dispatch line matches the stats row.
- **Brand marquee:** every name is outlined (stroke painted under a white fill, so the font's overlapping contours don't show). Hovering a name pauses the strip and fills that name black.
- **Launch offer:** deep dark purple background (`#1c0b3a`) with a soft glow behind the countdown, and a faint glow on the digits.
- **Hero:** the outlined "nexora" sits at the bottom centre of the hero with its baseline on the bottom edge. The category label next to "02/06" takes the active category's colour.
- **PC Builder viewer:** white stage with a faint purple wash; controls are white circles with dark icons, and "Add to cart" is black.
- **Testimonials:** the quote spans the full width of its column, the quote mark is smaller, and the avatar circles are grey with black letters (the selected one is black with a white letter).
- **PC Builder panel (round 3):** the panel holds the Open up slider, then the chosen part names as pills, then Power (total watts), Parts (count and cost) and Price (total). Below these are a small grey "Choose a part for every slot." line, an "Add PC to cart" pill and a grey "Start again" link. Build adjustments were removed; the service items stay in the data only so older saved bags still show them. "Add PC to cart" works only once all eight slots are filled and the build passes the checks.
- **Compatibility checks (demo rules, read from each part's spec line):** processor and motherboard socket must match; an ATX board can't go in a Mini-ITX case; an air cooler's rated TDP must cover the processor's draw; the power supply must give at least 20% headroom over the estimated draw. Each clash shows a red caution with details in the panel, outlines the clashing categories in red (their tick turns into a red "!") and marks the matching part pills.
- **Sign in:** the N logo tile and the Sign in button are brand purple (button text white); the demo box reads "DEMO USER  arjun@example.com | Pass: User@123" on one line in grey, wrapping only on narrow phones.
- **Hero heading:** the italic words ("flagships", "thinks"…) use a thin weight (250) to contrast with the heavy upright words.
- **Navbar logo:** hovering the logo turns its N tile purple, with a slight tilt.
- **PC Builder preview (round 4):** no "Add to cart" on the preview (the panel's "Add PC to cart" is the only one). The preview is now just the components, drawn flat in light tones on the white stage with no dark case shell, sides or vents. It still rotates, zooms and opens up.
- **PC Builder preview (round 5):** the preview is a black mid-tower based on the team's reference photo, built as a CSS 3D box. It has a tempered-glass side panel with a frame, corner screws and a sweeping reflection, showing the interior; a front panel with two triangular mesh sections, a power LED and an RGB strip that lights up once a case is chosen; a mesh top; and a soft floor shadow. It floats gently, fans spin and RGB parts pulse. Rotate, zoom, open up and part highlighting work as before. The mesh is a diamond-lattice stand-in for the photo's Y-shaped perforations.
