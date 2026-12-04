// Captures screenshots of the RECREATED site (never the reference) at the target widths.
// Usage: npm run build && npm run preview -- --port 4173 &  then  node scripts/screenshots.mjs [url] [--sections]
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const base = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'http://localhost:4173'
const widths = [1920, 1440, 1280, 1024, 768, 390]
const out = 'screenshots'
mkdirSync(out, { recursive: true })

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined })
for (const width of widths) {
  const height = width <= 390 ? 844 : width <= 768 ? 1024 : 900
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  await page.screenshot({ path: `${out}/home-hero-${width}.png` })
  // Walk down the page so scroll-linked sections render their scrubbed state.
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < total; y += 400) {
    await page.mouse.wheel(0, 400)
    await page.waitForTimeout(60)
  }
  await page.waitForTimeout(600)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${out}/home-full-${width}.png`, fullPage: true })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  console.log(`${width}px: horizontal overflow=${overflow}px, console errors=${errors.length}${errors.length ? ' → ' + errors.join(' | ') : ''}`)
  await page.close()
}
await browser.close()
