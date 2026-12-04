import { expect, test, type Page } from '@playwright/test'

// All tests target the RECREATED site served by `vite preview`. The reference site is never touched.

const collectErrors = (page: Page) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    // Remote Unsplash photos may be blocked in CI/sandboxes; the UI falls back to illustrations.
    if (m.type() === 'error' && !/Failed to load resource|images\.unsplash\.com/.test(m.text())) errors.push(m.text())
  })
  return errors
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.goto('/')
})

test('homepage renders every Phase 1 section with no console errors', async ({ page }) => {
  const errors = collectErrors(page)
  await page.reload()
  await expect(page.getByTestId('hero')).toBeVisible()
  await expect(page.getByTestId('marquee-left')).toBeAttached()
  await expect(page.getByTestId('brand-statement')).toBeAttached()
  await expect(page.getByTestId('stats')).toBeAttached()
  await expect(page.getByTestId('dept-grid')).toBeAttached()
  await expect(page.getByTestId('featured-grid')).toBeAttached()
  await expect(page.getByTestId('spotlight')).toBeAttached()
  await expect(page.getByTestId('countdown')).toBeAttached()
  await expect(page.locator('img:not([src])')).toHaveCount(0)
  expect(await page.locator('text=TEAM-001').count()).toBe(0)
  expect(errors).toEqual([])
})

test('navbar is transparent at the top and turns white on scroll', async ({ page }) => {
  const nav = page.locator('header.navbar')
  await expect(nav).toHaveAttribute('data-solid', 'false')
  expect(await nav.evaluate((el) => getComputedStyle(el).backgroundColor)).toMatch(/rgba\(\d+, \d+, \d+, 0\)/)
  await page.mouse.wheel(0, 600)
  await expect(nav).toHaveAttribute('data-solid', 'true')
  await expect
    .poll(() => nav.evaluate((el) => getComputedStyle(el).backgroundColor))
    .toMatch(/rgba\(255, 255, 255, 0\.9\d*\)/)
})

test('hero category strip rotates the ring and syncs all copy', async ({ page }) => {
  await expect(page.getByTestId('hero-label')).toHaveText('SMARTPHONES')
  await page.getByTestId('hero-strip-laptops').click()
  await expect(page.getByTestId('hero-index')).toContainText('02')
  await expect(page.getByTestId('hero-label')).toHaveText('LAPTOPS')
  await expect(page.getByTestId('hero-heading')).toHaveText('Silicon thatthinks faster')
  await expect(page.getByTestId('hero-desc')).toHaveText('Workstation power that still fits in a backpack.')
  await expect(page.getByTestId('hero-cta')).toContainText('Shop Laptops')
  await expect(page.getByTestId('hero-cta-circle')).toHaveCSS('background-color', 'rgb(37, 99, 235)')
  await expect(page.getByTestId('hero-strip-laptops')).toHaveAttribute('aria-selected', 'true')
  const track = page.getByTestId('hero-ring-track')
  await expect.poll(() => track.evaluate((el) => getComputedStyle(el).transform)).not.toBe('none')

  await page.getByTestId('hero-strip-accessories').click()
  await expect(page.getByTestId('hero-label')).toHaveText('ACCESSORIES')
  await expect(page.getByTestId('hero-cta-circle')).toHaveCSS('background-color', 'rgb(56, 189, 248)')
})

test('dragging the ring snaps to a new category', async ({ page }) => {
  const box = (await page.getByTestId('hero-ring').boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  for (let i = 1; i <= 12; i++) {
    await page.mouse.move(x - i * 14, y)
    await page.waitForTimeout(30)
  }
  await page.waitForTimeout(150)
  await page.mouse.up()
  await expect(page.getByTestId('hero-label')).not.toHaveText('SMARTPHONES')
})

test('marquee rows move in opposite directions with purple four-point stars', async ({ page }) => {
  const anim = (dir: string) =>
    page.locator(`[data-testid=marquee-${dir}] .marquee__track`).evaluate((el) => getComputedStyle(el).animationName)
  expect(await anim('left')).toBe('marquee-left')
  expect(await anim('right')).toBe('marquee-right')
  const star = page.locator('.marquee__star').first()
  await expect(star).toHaveCSS('color', 'rgb(139, 92, 246)')
  expect(await page.locator('.marquee__star path').first().getAttribute('d')).toContain('L')
})

test('brand statement reveals word by word on scroll and reverses', async ({ page }) => {
  const statement = page.getByTestId('brand-statement')
  const lastWord = statement.locator('.statement__word').last()
  const firstWord = statement.locator('.statement__word').first()
  await expect(lastWord).toHaveCSS('color', 'rgb(214, 214, 214)')
  const top = await statement.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  await page.evaluate((y) => window.scrollTo(0, y), top - 200)
  await expect.poll(() => firstWord.evaluate((el) => getComputedStyle(el).color), { timeout: 5000 }).toBe('rgb(17, 17, 17)')
  await page.waitForTimeout(800)
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect.poll(() => firstWord.evaluate((el) => getComputedStyle(el).color), { timeout: 5000 }).toBe('rgb(214, 214, 214)')
})

test('statistics show four values with three dividers', async ({ page }) => {
  const items = page.locator('.stats__item')
  await expect(items).toHaveCount(4)
  await expect(items.nth(0)).toContainText('24')
  await expect(items.nth(3)).toContainText('7-day')
  expect(await items.nth(0).evaluate((el) => getComputedStyle(el).borderLeftStyle)).toBe('none')
  for (const i of [1, 2, 3]) {
    expect(await items.nth(i).evaluate((el) => getComputedStyle(el).borderLeftStyle)).toBe('solid')
  }
})

const addProbes = (page: Page, testId: string) =>
  page.getByTestId(testId).evaluate((el) => {
    el.querySelectorAll('[data-probe]').forEach((n) => n.remove())
    for (const [name, css] of [
      ['tl', 'top:0;left:0'],
      ['tr', 'top:0;right:0'],
      ['bl', 'bottom:0;left:0'],
      ['br', 'bottom:0;right:0'],
    ]) {
      const d = document.createElement('i')
      d.dataset.probe = name
      d.style.cssText = `position:absolute;width:20px;height:20px;${css};pointer-events:none`
      el.appendChild(d)
    }
  })

test('department grid follows the bento layout', async ({ page }) => {
  const card = (slug: string) => page.getByTestId(`dept-${slug}`)
  await card('smartphones').scrollIntoViewIfNeeded()
  const a = (await card('smartphones').boundingBox())!
  const b = (await card('laptops').boundingBox())!
  const c = (await card('headphones').boundingBox())!
  const d = (await card('smartwatches').boundingBox())!
  expect(Math.abs(a.height - (c.y + c.height - b.y))).toBeLessThan(2) // card 1 spans 2 + 3 incl. gap
  expect(b.x).toBeGreaterThan(a.x + a.width - 1)
  expect(d.y).toBeGreaterThan(a.y + a.height)
  await expect(card('smartphones')).toContainText('6 devices')
  await expect(card('accessories')).toContainText('7 devices')
})

// Under perspective, the pressed corner moves away from the viewer, so a probe placed at
// that corner renders smaller than a probe at the opposite corner.
for (const [pressed, opposite] of [
  ['tr', 'bl'],
  ['tl', 'br'],
  ['br', 'tl'],
  ['bl', 'tr'],
] as const) {
  test(`department card: pressing ${pressed} tilts that corner back, then navigates`, async ({ page }) => {
    const id = 'dept-laptops'
    await page.getByTestId(id).scrollIntoViewIfNeeded()
    await addProbes(page, id)
    const t = (await page.getByTestId(id).boundingBox())!
    const x = pressed.endsWith('r') ? t.x + t.width - 30 : t.x + 30
    const y = pressed.startsWith('b') ? t.y + t.height - 30 : t.y + 30
    const w = (n: string) =>
      page.getByTestId(id).evaluate((el, k) => el.querySelector<HTMLElement>(`[data-probe=${k}]`)!.getBoundingClientRect().width, n)
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.waitForTimeout(350)
    expect(await w(pressed)).toBeLessThan(await w(opposite))
    await page.mouse.up()
    await expect(page).toHaveURL(/\/shop\/laptops$/)
  })
}

test('featured filters switch collections; add button expands and turns blue', async ({ page }) => {
  const grid = page.getByTestId('featured-grid')
  await grid.scrollIntoViewIfNeeded()
  await expect(grid.getByTestId('product-card')).toHaveCount(4)
  await expect(grid).toContainText('Samsung Galaxy Z Fold 6')
  await expect(grid).toContainText('₹1,64,999')
  await page.getByTestId('filter-trending').click()
  await expect(page.getByTestId('filter-trending')).toHaveAttribute('aria-selected', 'true')
  await expect(grid).not.toContainText('Samsung Galaxy Z Fold 6')
  await page.getByTestId('filter-editors-pick').click()
  await expect(grid).toContainText('Apple iPhone 16')

  const card = grid.getByTestId('product-card').first()
  const btn = card.getByTestId('add-to-cart')
  await expect(btn).toBeVisible()
  await page.waitForTimeout(400) // let the collection swap animation settle
  // The grid re-mounts its cards on a filter change, so re-read the box until it is stable.
  let narrow = 0
  await expect.poll(async () => (narrow = (await btn.boundingBox())?.width ?? 0)).toBeGreaterThan(0)
  await card.locator('.product-card__body').hover()
  await expect.poll(async () => (await btn.boundingBox())?.width ?? 0).toBeGreaterThan(narrow + 30)
  await btn.hover()
  await expect(btn).toHaveCSS('background-color', 'rgb(37, 99, 235)')
  await btn.click()
  await expect(page.getByRole('button', { name: /Cart, 1 items/ })).toBeVisible()
})

test('wishlist toggles and persists through a refresh', async ({ page }) => {
  const heart = page.getByTestId('featured-grid').getByTestId('wishlist-toggle').first()
  await heart.scrollIntoViewIfNeeded()
  await heart.click()
  await expect(heart).toHaveAttribute('aria-pressed', 'true')
  await page.reload()
  await expect(page.getByTestId('featured-grid').getByTestId('wishlist-toggle').first()).toHaveAttribute('aria-pressed', 'true')
  await page.goto('/wishlist')
  await expect(page.getByTestId('wishlist-grid').getByTestId('product-card')).toHaveCount(1)
})

test('cart quantity management and removal', async ({ page }) => {
  const btn = page.getByTestId('featured-grid').getByTestId('add-to-cart').nth(1)
  await btn.scrollIntoViewIfNeeded()
  await btn.click()
  await btn.click()
  await page.getByRole('button', { name: /Cart, 2 items/ }).click()
  const line = page.getByTestId('cart-line')
  await expect(line).toHaveCount(1)
  await expect(page.getByTestId('cart-subtotal')).toHaveText('₹1,59,800')
  await line.getByRole('button', { name: /Decrease/ }).click()
  await expect(page.getByTestId('cart-subtotal')).toHaveText('₹79,900')
  await line.getByRole('button', { name: /Remove/ }).click()
  await expect(page.getByText('Your bag is empty.')).toBeVisible()
})

test('search filters products', async ({ page }) => {
  await page.getByRole('searchbox', { name: 'Search products' }).fill('watch')
  await expect(page.locator('.nav-search__results li')).toHaveCount(2)
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/shop\?q=watch/)
  await expect(page.getByTestId('catalogue-grid').getByTestId('product-card')).toHaveCount(2)
})

test('shop menu: six departments, hovering one shows its cover image, the cover opens it', async ({ page }) => {
  await page.getByRole('button', { name: 'Shop', exact: true }).click()
  await expect(page.locator('.shop-menu__item')).toHaveCount(6)
  const preview = (await page.locator('.shop-menu__preview').boundingBox())!
  expect(Math.abs(preview.width - preview.height)).toBeLessThan(2) // square preview
  await page.getByTestId('shop-menu-headphones').hover()
  await expect(page.getByTestId('shop-menu-cover')).toHaveCount(1) // single cover, not a product grid
  await expect(page.getByTestId('shop-menu-cover')).toContainText('03/06')
  await expect(page.getByTestId('shop-menu-cover')).toContainText('Headphones')
  await expect(page.getByTestId('shop-menu-cover')).toContainText('Browse collection')
  await page.getByTestId('shop-menu-tablets').hover()
  await expect(page.getByTestId('shop-menu-cover')).toContainText('Tablets')
  await page.getByTestId('shop-menu-go').click()
  await expect(page).toHaveURL(/\/shop\/tablets$/)
  await expect(page.getByTestId('catalogue-grid').getByTestId('product-card')).toHaveCount(2)
})

test('spotlight pins, slides the cards under a fixed header and releases', async ({ page }) => {
  const section = page.getByTestId('spotlight')
  const top = await section.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  await page.evaluate((y) => window.scrollTo(0, y + 10), top)
  await page.waitForTimeout(1200)
  const firstStart = (await page.getByTestId('spotlight-card').first().boundingBox())!
  expect(firstStart.x).toBeGreaterThanOrEqual(0)

  await page.evaluate((y) => window.scrollTo(0, y + 1600), top)
  await page.waitForTimeout(1600)
  expect(await section.evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBeCloseTo(0, 0) // pinned
  const firstMid = (await page.getByTestId('spotlight-card').first().boundingBox())!
  expect(firstMid.x).toBeLessThan(firstStart.x - 200) // cards have travelled left
  const head = (await page.getByTestId('spotlight-intro').boundingBox())!
  expect(head.x).toBeGreaterThanOrEqual(0) // header stays in place
  await expect(page.locator('header.navbar')).toHaveAttribute('data-hidden', 'true') // navbar out of the way
  const fill = await page.getByTestId('spotlight-progress').evaluate((el) => el.getBoundingClientRect().width)
  expect(fill).toBeGreaterThan(50) // purple progress line has advanced
  const card = (await page.getByTestId('spotlight-card').first().boundingBox())!
  expect(Math.abs(card.width - card.height)).toBeLessThan(2) // square cards

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForTimeout(1600)
  const lastCard = (await page.getByTestId('spotlight-card').last().boundingBox())!
  const vw = page.viewportSize()!.width
  expect(lastCard.x + lastCard.width).toBeLessThanOrEqual(vw)
  expect(await section.evaluate((el) => el.getBoundingClientRect().top)).toBeLessThan(0) // released
  await expect(page.locator('header.navbar')).toHaveAttribute('data-hidden', 'false')
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0)
})

test('countdown ticks with leading zeros and coupon copies', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const sec = page.getByTestId('countdown-sec')
  await sec.scrollIntoViewIfNeeded()
  await expect(sec).toHaveText(/^\d{2}$/)
  const first = await sec.textContent()
  await expect.poll(() => sec.textContent(), { timeout: 3000 }).not.toBe(first)
  await page.getByTestId('coupon-copy').click()
  await expect(page.getByTestId('coupon-copied')).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('NEXORA10')
})

test('Start Shopping navigates to the catalogue', async ({ page }) => {
  const cta = page.getByRole('link', { name: 'Start Shopping' })
  await cta.scrollIntoViewIfNeeded()
  await cta.click()
  await expect(page).toHaveURL(/\/shop$/)
  await expect(page.getByTestId('catalogue-grid').getByTestId('product-card')).toHaveCount(24)
})

test('product detail shows simulated stock and adds to cart', async ({ page }) => {
  await page.goto('/product/apple-iphone-16')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Apple iPhone 16')
  await expect(page.getByTestId('stock-badge')).toContainText('In stock')
  await page.getByTestId('pdp-add').click()
  await expect(page.getByTestId('cart-line')).toHaveCount(1)
})

for (const width of [1920, 1280, 1024, 768, 390]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await page.waitForTimeout(400)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0)
    const cols = await page
      .getByTestId('featured-grid')
      .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)
    expect(cols).toBe(width > 1024 ? 4 : 2)
  })
}

test('assurances box sits after the launch offer with four equal panels', async ({ page }) => {
  const box = page.getByTestId('assurances')
  await box.scrollIntoViewIfNeeded()
  const items = box.locator('.assurances__item')
  await expect(items).toHaveCount(4)
  await expect(items.nth(0)).toContainText('Sealed & genuine')
  await expect(items.nth(1)).toContainText('Express by default')
  await expect(items.nth(2)).toContainText('7-day replacement')
  await expect(items.nth(3)).toContainText('Humans on call')
  const widths = await items.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)))
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1)
  const offerBottom = await page.locator('#offers').evaluate((el) => el.getBoundingClientRect().bottom)
  expect((await box.boundingBox())!.y).toBeGreaterThan(offerBottom - 1)
})

test('brand marquee shows outlined names; hovering one pauses the strip and fills it', async ({ page }) => {
  const strip = page.getByTestId('brand-marquee')
  await strip.scrollIntoViewIfNeeded()
  const name = strip.locator('.brands__name').first()
  await expect(name).toHaveCSS('color', 'rgb(255, 255, 255)')
  await expect(name).toHaveCSS('-webkit-text-stroke-color', 'rgb(154, 154, 154)')
  await expect(strip.locator('.brands__dot').first()).toHaveCSS('background-color', 'rgb(139, 92, 246)')
  const track = strip.locator('.brands__track')
  expect(await track.evaluate((el) => getComputedStyle(el).animationName)).toBe('marquee-left')
  await name.hover({ force: true })
  await expect(name).toHaveCSS('color', 'rgb(17, 17, 17)')
  expect(await track.evaluate((el) => getComputedStyle(el).animationPlayState)).toBe('paused')
})

test('customer list switches the quote', async ({ page }) => {
  const section = page.getByTestId('testimonials')
  await section.scrollIntoViewIfNeeded()
  await expect(page.getByTestId('review-quote')).toContainText('Ordered the XM6 at 11pm')
  await page.getByTestId('review-tab-1').click()
  await expect(page.getByTestId('review-tab-1')).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByTestId('review-quote')).toContainText('talked me down to the Pro')
  await expect(section).toContainText('Bought MacBook Pro M4')
  await page.getByTestId('review-tab-2').click()
  await expect(page.getByTestId('review-quote')).toContainText('My watch strap arrived scratched.')
})

test('newsletter validates the email and confirms', async ({ page }) => {
  const input = page.getByTestId('newsletter-input')
  await input.scrollIntoViewIfNeeded()
  await input.fill('not-an-email')
  await page.getByTestId('newsletter-submit').click()
  await expect(input).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByTestId('newsletter')).toContainText('valid email')
  await input.fill('kishan@example.com')
  await page.getByTestId('newsletter-submit').click()
  await expect(page.getByTestId('newsletter-done')).toBeVisible()
})

test('footer shows contact, link columns and wordmark; links work', async ({ page }) => {
  const footer = page.getByTestId('footer')
  await footer.scrollIntoViewIfNeeded()
  await expect(footer).toContainText('NEXORA HQ, Koramangala, Bangalore 560034')
  await expect(footer).toContainText('+91 1800-NEXORA')
  await expect(footer).toContainText('support@nexora.com')
  for (const h of ['Shop', 'Account', 'Company']) await expect(footer.getByRole('heading', { name: h })).toBeVisible()
  await footer.getByRole('link', { name: 'Headphones' }).click()
  await expect(page).toHaveURL(/\/shop\/headphones$/)
  const f2 = page.getByTestId('footer')
  await f2.scrollIntoViewIfNeeded()
  await f2.getByRole('button', { name: 'Cart' }).click()
  await expect(page.getByRole('dialog', { name: 'Shopping bag' })).toBeVisible()
})

test('department card eases backward on hover, toward the cursor corner', async ({ page }) => {
  const id = 'dept-headphones'
  await page.getByTestId(id).scrollIntoViewIfNeeded()
  await addProbes(page, id)
  const t = (await page.getByTestId(id).boundingBox())!
  const w = (n: string) =>
    page.getByTestId(id).evaluate((el, k) => el.querySelector<HTMLElement>(`[data-probe=${k}]`)!.getBoundingClientRect().width, n)
  await page.mouse.move(t.x + t.width - 30, t.y + t.height - 30)
  await page.waitForTimeout(400)
  expect(await w('br')).toBeLessThan(await w('tl'))
  const zHover = await page.getByTestId(id).evaluate((el) => el.style.transform)
  expect(zHover).toMatch(/translateZ\(-/)
  await page.mouse.move(5, 5)
  await page.waitForTimeout(600)
  expect(await page.getByTestId(id).evaluate((el) => el.style.transform)).not.toMatch(/translateZ\(-1\d/)
})

test('hero: space background canvas animates, ring auto-advances, cursor at top tilts to a top view', async ({ page }) => {
  const canvas = page.getByTestId('hero-stars')
  await expect(canvas).toBeVisible()
  const snap = () => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL().length)
  const a = await snap()
  await page.waitForTimeout(600)
  expect(await snap()).not.toBe(a) // stars are moving

  await page.mouse.move(5, 890)
  await expect(page.getByTestId('hero-label')).toHaveText('SMARTPHONES')
  await expect(page.getByTestId('hero-label')).not.toHaveText('SMARTPHONES', { timeout: 7000 }) // timed switch

  const box = (await page.getByTestId('hero-ring').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + 10)
  await expect
    .poll(async () => {
      const t = await page.getByTestId('hero-ring-tilt').evaluate((el) => el.style.transform)
      return Number(/rotateX\((-?[\d.]+)deg\)/.exec(t)?.[1] ?? 0)
    })
    .toBeLessThan(-25)
})

test('PC Builder: categories, 4 option cards, live viewer, zoom/rotate, add build to cart', async ({ page }) => {
  await page.goto('/pc-builder')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Build your PC')
  for (const s of ['processor', 'motherboard', 'memory', 'graphics', 'cooler', 'power', 'case', 'storage']) {
    await expect(page.getByTestId(`pc-slot-${s}`)).toBeVisible()
  }
  const cards = page.getByTestId('pc-card')
  await expect(cards).toHaveCount(4)
  await expect(cards.first()).toContainText('VERTEX')
  await expect(cards.first()).toContainText('Vertex V5 8600')
  await expect(cards.first()).toContainText('6 cores · Socket V7 · 65W')
  await expect(cards.first()).toContainText('60 left')
  await expect(page.getByTestId('pc-add')).toHaveCount(0) // no cart button on the preview
  await expect(page.getByTestId('pc-add-bottom')).toBeDisabled()

  await cards.first().click()
  await expect(cards.first()).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('pc-slot-processor')).toContainText('Vertex V5 8600')
  await expect(page.getByTestId('pc-total')).toHaveText('₹18,999')
  await expect(page.getByTestId('pc-slot-motherboard')).toHaveAttribute('aria-current', 'step') // auto-advance

  await page.getByTestId('pc-card').nth(0).click()
  await expect(page.getByTestId('pc-total')).toHaveText('₹34,998')

  const box = page.locator('.pcv-box')
  const before = await box.evaluate((el) => el.style.transform)
  await page.getByTestId('pc-rotate').click()
  await page.getByTestId('pc-zoom-in').click()
  await expect.poll(() => box.evaluate((el) => el.style.transform)).not.toBe(before)
  await expect(page.getByTestId('pc-viewer')).toContainText('115%')

  // Open-up slider spreads the parts apart (exploded view).
  const cpuSlot = page.locator('.pcv-slot').nth(1)
  const t0 = await cpuSlot.evaluate((el) => (el as HTMLElement).style.transform)
  await page.getByTestId('pc-open').fill('100')
  await expect.poll(() => cpuSlot.evaluate((el) => (el as HTMLElement).style.transform)).not.toBe(t0)

  await expect(page.getByTestId('pc-power')).toContainText('105 W') // 65W CPU + 40W board
  await expect(page.getByTestId('pc-chips')).toContainText('Arcline B760 Wave')
  await expect(page.getByText('Choose a part for every slot.')).toBeVisible()
  await expect(page.getByTestId('pc-add-bottom')).toBeDisabled() // incomplete build

  // Fill the remaining slots with the first option each.
  for (const s of ['memory', 'graphics', 'cooler', 'power', 'case', 'storage']) {
    await page.getByTestId(`pc-slot-${s}`).click()
    await page.getByTestId('pc-card').first().click()
  }
  await expect(page.getByTestId('pc-caution')).toHaveCount(0)
  await expect(page.getByText('Choose a part for every slot.')).toHaveCount(0)
  await expect(page.getByTestId('pc-total')).toHaveText('₹1,06,992')
  await page.getByTestId('pc-add-bottom').click()
  await expect(page.getByTestId('cart-line')).toHaveCount(8)
  await expect(page.getByTestId('cart-subtotal')).toHaveText('₹1,06,992')
  await page.keyboard.press('Escape')

  // A Socket C9 board with a Socket V7 processor is flagged in red with details.
  await page.getByTestId('pc-slot-motherboard').click()
  await page.getByTestId('pc-card').nth(2).click()
  await expect(page.getByTestId('pc-caution')).toContainText('Socket V7')
  await expect(page.getByTestId('pc-slot-processor')).toHaveClass(/is-clash/)
  await expect(page.getByTestId('pc-slot-motherboard')).toHaveCSS('border-color', 'rgb(239, 68, 68)')
  await expect(page.getByTestId('pc-add-bottom')).toBeDisabled()

  await page.getByTestId('pc-restart').click()
  await expect(page.getByTestId('pc-total')).toHaveText('₹0')
  await expect(page.getByTestId('pc-slot-processor')).toContainText('Not selected')
})

test('Offers page: two promo cards, copy code, newsletter + footer; codes apply in the bag', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.getByRole('link', { name: 'Offers', exact: true }).first().click()
  await expect(page).toHaveURL(/\/offers$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Deals & Promotions')
  const cards = page.getByTestId('offer-card')
  await expect(cards).toHaveCount(2)
  await expect(cards.nth(0)).toContainText('NEXORA Launch special')
  await expect(cards.nth(0)).toContainText('5,000')
  await expect(cards.nth(1)).toContainText('Flat ₹2,000 off')
  await expect(cards.nth(1)).toContainText('50,000')
  await cards.nth(1).getByTestId('offer-copy').click()
  await expect(cards.nth(1).getByTestId('offer-copy')).toContainText('Copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('FLAT2000')
  await expect(page.getByTestId('newsletter')).toBeVisible()
  await expect(page.getByTestId('footer')).toBeVisible()

  // Apply NEXORA10 in the bag: 10% off ₹79,900 = ₹7,990.
  await page.goto('/product/apple-iphone-16')
  await page.getByTestId('pdp-add').click()
  await page.getByTestId('cart-coupon-input').fill('nope')
  await page.getByTestId('cart-coupon-apply').click()
  await expect(page.getByText('That code is not valid.')).toBeVisible()
  await page.getByTestId('cart-coupon-input').fill('nexora10')
  await page.getByTestId('cart-coupon-apply').click()
  await expect(page.getByTestId('cart-discount')).toHaveText('−₹7,990')
  await expect(page.getByTestId('cart-total')).toHaveText('₹71,910')
})

test('Sign in page: validates, rejects unknown users, demo account signs in and out', async ({ page }) => {
  await page.getByRole('link', { name: 'Sign in' }).first().click()
  await expect(page).toHaveURL(/\/signin$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welcome back')
  await expect(page.getByText('Sign in to your nexora account')).toBeVisible()
  await expect(page.getByText("Don't have an account?")).toBeVisible()
  await expect(page.getByTestId('signin-demo')).toContainText('arjun@example.com')
  await expect(page.getByTestId('signin-demo')).toContainText('User@123')
  await page.getByTestId('signin-submit').click()
  await expect(page.getByText('Enter a valid email address.')).toBeVisible()
  await page.getByTestId('signin-email').fill('kishan@example.com')
  await page.getByTestId('signin-password').fill('secret123')
  await page.getByTestId('signin-submit').click()
  await expect(page.getByTestId('signin-form-error')).toBeVisible()
  await page.getByTestId('signin-demo').click()
  await expect(page.getByTestId('signin-email')).toHaveValue('arjun@example.com')
  await page.getByRole('button', { name: 'Show password' }).click()
  await expect(page.getByTestId('signin-password')).toHaveAttribute('type', 'text')
  await page.getByTestId('signin-submit').click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByTestId('nav-account')).toHaveText('Hi, Arjun')
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('User@123')
  await page.getByTestId('nav-account').click()
  await page.getByTestId('signout').click()
  await expect(page.getByTestId('nav-account')).toHaveText('Sign in')
})

test('New in page: filter sidebar applies categories, brand, price and rating; reset restores', async ({ page }) => {
  await page.getByRole('link', { name: 'New in', exact: true }).first().click()
  await expect(page).toHaveURL(/\/new-in$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Explore catalogue')
  const count = page.getByTestId('newin-count')
  await expect(count).toHaveText('Showing 6 of 6 premium electronics')
  const cards = page.getByTestId('newin-grid').getByTestId('product-card')
  await expect(cards).toHaveCount(6)

  // Staged: nothing changes until Apply.
  await page.getByTestId('newin-brand-samsung').check()
  await expect(count).toHaveText('Showing 6 of 6 premium electronics')
  await page.getByTestId('newin-apply').click()
  await expect(count).toHaveText('Showing 3 of 6 premium electronics')

  await page.getByTestId('newin-max').fill('25000')
  await page.getByTestId('newin-apply').click()
  await expect(count).toHaveText('Showing 1 of 6 premium electronics')
  await expect(cards.first()).toContainText('Galaxy Buds3 Pro')

  await page.getByTestId('newin-min').fill('90000')
  await page.getByTestId('newin-apply').click()
  await expect(page.getByText('Min price must be less than max price.')).toBeVisible()

  await page.getByTestId('newin-reset').click()
  await expect(count).toHaveText('Showing 6 of 6 premium electronics')
  await page.getByTestId('newin-rating-4.5').check()
  await page.getByTestId('newin-apply').click()
  await expect(count).toHaveText('Showing 4 of 6 premium electronics') // MacBook Pro 4.9, Pencil Pro 4.8, Pixel 9 Pro 4.5, Tab S9 4.5
  await expect(page.getByText('4 stars & above')).toBeVisible()
  await expect(page.getByTestId('newin-min')).toHaveCSS('background-color', 'rgb(255, 255, 255)')
  await expect(page.getByTestId('newin-brand-apple')).toHaveCSS('border-radius', '50%')
})

test('shop menu department opens New in with that category pre-selected', async ({ page }) => {
  await page.getByRole('button', { name: 'Shop', exact: true }).click()
  await page.getByTestId('shop-menu-tablets').click()
  await expect(page).toHaveURL(/\/new-in\?category=tablets$/)
  await expect(page.getByTestId('shop-menu')).toHaveCount(0)
  await expect(page.getByTestId('newin-count')).toHaveText('Showing 1 of 6 premium electronics')
  await expect(page.getByTestId('newin-grid')).toContainText('Galaxy Tab S9')
})
