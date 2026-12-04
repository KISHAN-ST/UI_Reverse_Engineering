import { useParams, useSearchParams, Link } from 'react-router-dom'
import { ProductCard } from '../components/FeaturedProducts/ProductCard'
import { categories, categoryBySlug } from '../data/categories'
import { featuredCollections, featuredFilters, products, searchProducts } from '../data/products'
import type { FeaturedFilter, Product } from '../types'
import './pages.css'

const isFilter = (v: string | null): v is FeaturedFilter => featuredFilters.some((f) => f.id === v)

/** Product catalogue: all devices, one department, a search query or a featured collection. */
export function CataloguePage() {
  const { category } = useParams()
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  const filter = params.get('filter')
  const cat = categoryBySlug(category)

  let list: Product[] = products
  let title: React.ReactNode = (
    <>
      Every <em>device</em>
    </>
  )
  let eyebrow = 'The catalogue'

  if (category && !cat) {
    list = []
    title = 'Unknown department'
  } else if (cat) {
    list = products.filter((p) => p.category === cat.slug)
    title = cat.name
    eyebrow = `${cat.number} — Department`
  } else if (q) {
    list = searchProducts(q)
    title = (
      <>
        Results for <em>“{q}”</em>
      </>
    )
    eyebrow = 'Search'
  } else if (isFilter(filter)) {
    list = featuredCollections[filter].map((id) => products.find((p) => p.id === id)).filter((p): p is Product => !!p)
    title = featuredFilters.find((f) => f.id === filter)!.label
    eyebrow = 'Collection'
  }

  return (
    <section className="page container catalogue">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="page-title">{title}</h1>
      <p className="catalogue__count">
        {list.length} {list.length === 1 ? 'device' : 'devices'}
      </p>

      <nav className="chip-row" aria-label="Departments">
        <Link to="/shop" className={`chip ${!cat && !q && !filter ? 'is-active' : ''}`}>
          All
        </Link>
        {categories.map((c) => (
          <Link key={c.slug} to={`/shop/${c.slug}`} className={`chip ${cat?.slug === c.slug ? 'is-active' : ''}`}>
            {c.name}
          </Link>
        ))}
      </nav>

      {list.length ? (
        <div className="catalogue__grid" data-testid="catalogue-grid">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="page-lead">Nothing matches that yet. Try another search or department.</p>
      )}
    </section>
  )
}
