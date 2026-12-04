import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories } from '../../data/categories'
import { useUiStore } from '../../store/useUiStore'
import { InstagramIcon, LinkedinIcon, TwitterIcon, YoutubeIcon } from './SocialIcons'
import './Footer.css'

const socials = [
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'Twitter', Icon: TwitterIcon },
  { label: 'YouTube', Icon: YoutubeIcon },
  { label: 'LinkedIn', Icon: LinkedinIcon },
]

export function Footer() {
  const openCart = useUiStore((s) => s.openCart)

  return (
    <footer className="footer" data-testid="footer">
      <div className="footer__inner container container--bleed">
        <div className="footer__top">
          <address className="footer__contact">
            <p>
              <MapPin size={18} aria-hidden="true" />
              <span>NEXORA HQ, Koramangala, Bangalore 560034</span>
            </p>
            <p>
              <Phone size={18} aria-hidden="true" />
              <span>+91 1800-NEXORA</span>
            </p>
            <p>
              <Mail size={18} aria-hidden="true" />
              <span>support@nexora.com</span>
            </p>
            <ul className="footer__socials" aria-label="Social media (links coming soon)">
              {socials.map(({ label, Icon }) => (
                <li key={label}>
                  <span className="footer__social" role="img" aria-label={`${label} (coming soon)`} title={`${label} — coming soon`}>
                    <Icon />
                  </span>
                </li>
              ))}
            </ul>
          </address>

          <nav className="footer__col" aria-label="Shop">
            <h3>Shop</h3>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to={`/shop/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Account">
            <h3>Account</h3>
            <ul>
              <li>
                <Link to="/info/profile">Profile</Link>
              </li>
              <li>
                <Link to="/info/orders">Orders</Link>
              </li>
              <li>
                <Link to="/wishlist">Wishlist</Link>
              </li>
              <li>
                <button type="button" onClick={openCart}>
                  Cart
                </button>
              </li>
              <li>
                <Link to="/signin">Sign in</Link>
              </li>
              <li>
                <Link to="/info/create-account">Create account</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Company">
            <h3>Company</h3>
            <ul>
              <li>
                <Link to="/info/about">About</Link>
              </li>
              <li>
                <Link to="/info/contact">Contact</Link>
              </li>
              <li>
                <Link to="/info/faq">FAQ</Link>
              </li>
              <li>
                <Link to="/offers">Offers</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__brand">
          <p className="footer__wordmark" aria-hidden="true">
            nexora
          </p>
        </div>

        <div className="footer__legal">
          <p>© 2026 Nexora Technologies Pvt Ltd</p>
          <button
            type="button"
            className="footer__totop"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            data-testid="footer-top"
          >
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
