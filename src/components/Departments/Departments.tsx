import { categories } from '../../data/categories'
import { DepartmentCard } from './DepartmentCard'
import './Departments.css'

const AREAS = ['a', 'b', 'c', 'd', 'e', 'f']

export function Departments() {
  return (
    <section className="departments container container--bleed" id="departments" aria-labelledby="departments-title">
      <div className="section-head">
        <div>
          <span className="eyebrow">The Departments</span>
          <h2 id="departments-title" className="section-title">
            Six aisles. <em>Nothing</em> filler.
          </h2>
        </div>
        <p className="section-aside section-aside--grey">Pick a department to see every device we stock.</p>
      </div>

      <div className="dept-grid" data-testid="dept-grid">
        {categories.map((c, i) => (
          <DepartmentCard key={c.slug} category={c} area={AREAS[i]} />
        ))}
      </div>
    </section>
  )
}
