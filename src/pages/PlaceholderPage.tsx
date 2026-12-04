import { PillCta } from '../components/common/PillCta'
import './pages.css'

interface PlaceholderPageProps {
  eyebrow: string
  title: string
  body: string
}

/** Minimal, clearly-temporary screen for routes that have not been specified yet. */
export function PlaceholderPage({ eyebrow, title, body }: PlaceholderPageProps) {
  return (
    <section className="page container placeholder-page">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="page-title">{title}</h1>
      <p className="page-lead">{body}</p>
      <PillCta to="/shop">Browse devices</PillCta>
    </section>
  )
}
