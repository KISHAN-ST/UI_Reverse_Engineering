import { useParams } from 'react-router-dom'
import { NotFoundPage } from './NotFoundPage'
import { PlaceholderPage } from './PlaceholderPage'

/** Temporary screens for footer links whose pages have not been specified yet. */
const pages: Record<string, { eyebrow: string; title: string; body: string }> = {
  profile: { eyebrow: 'Account', title: 'Your profile', body: 'Accounts are not part of Phase 1 yet.' },
  orders: { eyebrow: 'Account', title: 'Your orders', body: 'Order history will appear here once accounts are live.' },
  'create-account': { eyebrow: 'Account', title: 'Create an account', body: 'Sign-up has not been specified yet.' },
  about: { eyebrow: 'Company', title: 'About nexora', body: 'Fewer devices, more certainty. This page is a placeholder.' },
  contact: { eyebrow: 'Company', title: 'Contact us', body: 'NEXORA HQ, Koramangala, Bangalore 560034 · +91 1800-NEXORA · support@nexora.com' },
  faq: { eyebrow: 'Company', title: 'FAQ', body: 'Answers to common questions will live here. This page is a placeholder.' },
}

export function InfoPage() {
  const { page } = useParams()
  const info = page ? pages[page] : undefined
  if (!info) return <NotFoundPage />
  return <PlaceholderPage {...info} />
}
