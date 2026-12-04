import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw, SlidersHorizontal, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/FeaturedProducts/ProductCard'
import { categories } from '../data/categories'
import { newArrivalIds, productById } from '../data/products'
import type { CategorySlug, Product } from '../types'
import './NewInPage.css'

interface Filters {
  categories: CategorySlug[]
  brands: string[]
  min: string
  max: string
  rating: number
}

const EMPTY: Filters = { categories: [], brands: [], min: '', max: '', rating: 0 }
const RATINGS = [
  { value: 4.5, label: '4.5 stars & above' },
  { value: 4, label: '4 stars & above' },
  { value: 0, label: 'All ratings' },
]

const titleCase = (b: string) => b.charAt(0) + b.slice(1).toLowerCase()

function applyFilters(list: Product[], f: Filters) {
  const min = f.min === '' ? -Infinity : Number(f.min)
  const max = f.max === '' ? Infinity : Number(f.max)
  return list.filter(
    (p) =>
      (!f.categories.length || f.categories.includes(p.category as CategorySlug)) &&
      (!f.brands.length || f.brands.includes(p.brand)) &&
      p.price >= min &&
      p.price <= max &&
      p.rating >= f.rating,
  )
}

/** `/new-in?category=<slug>` (from the Shop menu) opens with that department already ticked and applied. */
export function NewInPage() {
  const [params] = useSearchParams()
  const slug = params.get('category')
  const preset = categories.some((c) => c.slug === slug) ? (slug as CategorySlug) : null
  return <NewInView key={preset ?? 'all'} preset={preset} />
}

/** "New in" collection with a filter sidebar. Selections are staged and take effect on "Apply filters". */
function NewInView({ preset }: { preset: CategorySlug | null }) {
  const source = useMemo(() => newArrivalIds.map(productById).filter((p): p is Product => Boolean(p)), [])
  const initial: Filters = preset ? { ...EMPTY, categories: [preset] } : EMPTY
  const [draft, setDraft] = useState<Filters>(initial)
  const [applied, setApplied] = useState<Filters>(initial)
  const [priceError, setPriceError] = useState('')
  const [open, setOpen] = useState(false)

  const cats = categories.filter((c) => source.some((p) => p.category === c.slug))
  const brands = [...new Set(source.map((p) => p.brand))].sort()
  const results = applyFilters(source, applied)
  const dirty = JSON.stringify(draft) !== JSON.stringify(applied)

  const toggle = <K extends 'categories' | 'brands'>(key: K, value: Filters[K][number]) =>
    setDraft((d) => {
      const list = d[key] as string[]
      return { ...d, [key]: list.includes(value) ? list.filter((x) => x !== value) : [...list, value] }
    })

  const apply = (e: React.FormEvent) => {
    e.preventDefault()
    if (draft.min !== '' && draft.max !== '' && Number(draft.min) > Number(draft.max)) {
      setPriceError('Min price must be less than max price.')
      return
    }
    setPriceError('')
    setApplied(draft)
    setOpen(false)
  }

  const reset = () => {
    setDraft(EMPTY)
    setApplied(EMPTY)
    setPriceError('')
  }

  return (
    <section className="page newin container container--wide" data-testid="newin-page">
      <div className="newin__layout">
        <aside className={`newin__side ${open ? 'is-open' : ''}`} aria-label="Filters">
          <button
            type="button"
            className="newin__toggle"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <SlidersHorizontal size={16} aria-hidden="true" /> Filters
          </button>
          <form className="newin__filters" onSubmit={apply} data-testid="newin-filters">
            <div className="newin__filters-head">
              <h2>Filter</h2>
              <button type="button" className="newin__reset" onClick={reset} data-testid="newin-reset">
                <RotateCcw size={14} aria-hidden="true" /> Reset
              </button>
            </div>

            <fieldset className="newin__group">
              <legend>Categories</legend>
              {cats.map((c) => (
                <label key={c.slug} className="newin__check">
                  <input
                    type="checkbox"
                    checked={draft.categories.includes(c.slug)}
                    onChange={() => toggle('categories', c.slug)}
                    data-testid={`newin-cat-${c.slug}`}
                  />
                  <span>{c.name}</span>
                  <small>{source.filter((p) => p.category === c.slug).length}</small>
                </label>
              ))}
            </fieldset>

            <fieldset className="newin__group">
              <legend>Brand</legend>
              {brands.map((b) => (
                <label key={b} className="newin__check">
                  <input
                    type="checkbox"
                    checked={draft.brands.includes(b)}
                    onChange={() => toggle('brands', b)}
                    data-testid={`newin-brand-${b.toLowerCase()}`}
                  />
                  <span>{titleCase(b)}</span>
                  <small>{source.filter((p) => p.brand === b).length}</small>
                </label>
              ))}
            </fieldset>

            <fieldset className="newin__group">
              <legend>Price range</legend>
              <div className="newin__price">
                <label>
                  <span className="visually-hidden">Minimum price</span>
                  <span className="newin__rupee" aria-hidden="true">₹</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    placeholder="Min"
                    value={draft.min}
                    onChange={(e) => setDraft((d) => ({ ...d, min: e.target.value }))}
                    data-testid="newin-min"
                  />
                </label>
                <span className="newin__dash" aria-hidden="true">–</span>
                <label>
                  <span className="visually-hidden">Maximum price</span>
                  <span className="newin__rupee" aria-hidden="true">₹</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    placeholder="Max"
                    value={draft.max}
                    onChange={(e) => setDraft((d) => ({ ...d, max: e.target.value }))}
                    data-testid="newin-max"
                  />
                </label>
              </div>
              {priceError ? <p className="newin__error">{priceError}</p> : null}
            </fieldset>

            <fieldset className="newin__group">
              <legend>Customer rating</legend>
              {RATINGS.map((r) => (
                <label key={r.value} className="newin__check newin__radio">
                  <input
                    type="radio"
                    name="rating"
                    checked={draft.rating === r.value}
                    onChange={() => setDraft((d) => ({ ...d, rating: r.value }))}
                    data-testid={`newin-rating-${r.value}`}
                  />
                  {r.value ? <Star size={14} className="newin__star" aria-hidden="true" /> : null}
                  <span>{r.label}</span>
                </label>
              ))}
            </fieldset>

            <button type="submit" className={`newin__apply ${dirty ? 'is-dirty' : ''}`} data-testid="newin-apply">
              Apply filters
            </button>
          </form>
        </aside>

        <div className="newin__main">
          <span className="eyebrow">All collection</span>
          <h1 className="page-title newin__title">Explore catalogue</h1>
          <p className="newin__count" data-testid="newin-count">
            Showing {results.length} of {source.length} premium electronics
          </p>

          {results.length ? (
            <motion.div layout className="newin__grid" data-testid="newin-grid">
              <AnimatePresence mode="popLayout">
                {results.map((p) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="newin__empty">
              <p>No devices match these filters.</p>
              <button type="button" onClick={reset}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
