import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './common.css'

interface PillCtaProps {
  to: string
  children: React.ReactNode
  variant?: 'dark' | 'light'
  className?: string
}

/** Premium animated pill CTA (shimmer sweep + purple fill on hover). */
export function PillCta({ to, children, variant = 'dark', className = '' }: PillCtaProps) {
  return (
    <Link to={to} className={`pill-cta ${variant === 'light' ? 'pill-cta--light' : ''} ${className}`}>
      <span>{children}</span>
      <span className="pill-cta__icon" aria-hidden="true">
        <ArrowRight size={18} strokeWidth={2.2} />
      </span>
    </Link>
  )
}
