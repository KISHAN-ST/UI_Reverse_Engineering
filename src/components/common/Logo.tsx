import { Link } from 'react-router-dom'
import './common.css'

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="logo" aria-label="nexora home" onClick={onClick}>
      <span className="logo__mark" aria-hidden="true">
        N
      </span>
      <span className="logo__word">nexora</span>
    </Link>
  )
}
