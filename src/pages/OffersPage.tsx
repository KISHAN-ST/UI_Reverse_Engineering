import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, IndianRupee, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Newsletter } from '../components/Newsletter/Newsletter'
import { coupons, type Coupon } from '../data/coupons'
import { copyText } from '../utils/clipboard'
import './OffersPage.css'

const inr = new Intl.NumberFormat('en-IN')

function OfferCard({ coupon, index }: { coupon: Coupon; index: number }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const onCopy = async () => {
    if (!(await copyText(coupon.code))) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1800)
  }

  return (
    <motion.article
      className="offer-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      data-testid="offer-card"
    >
      <span className="offer-card__badge">
        <Sparkles size={14} aria-hidden="true" />
        Special offer
      </span>
      <h2 className="offer-card__title">{coupon.title}</h2>
      <p className="offer-card__desc">{coupon.description}</p>
      <p className="offer-card__min">
        Minimum order:{' '}
        <span className="offer-card__amount">
          <IndianRupee size={14} aria-hidden="true" />
          <span className="tabular">{inr.format(coupon.minOrder)}</span>
        </span>
      </p>
      <hr className="offer-card__rule" />
      <div className="offer-card__foot">
        <span className="offer-card__code" data-testid="offer-code">
          {coupon.code}
        </span>
        <button
          type="button"
          className={`offer-card__copy ${copied ? 'is-copied' : ''}`}
          onClick={onCopy}
          aria-label={copied ? `Code ${coupon.code} copied` : `Copy code ${coupon.code}`}
          data-testid="offer-copy"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={String(copied)}
              className="offer-card__copy-inner"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {copied ? <Check size={16} strokeWidth={2.6} /> : <Copy size={16} />}
              {copied ? 'Copied' : 'Copy code'}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
    </motion.article>
  )
}

/** Deals & Promotions page; ends with The Drop newsletter and the site footer, as on the homepage. */
export function OffersPage() {
  return (
    <>
      <section className="page offers container" data-testid="offers-page">
        <header className="offers__head">
          <h1 className="offers__title">Deals &amp; Promotions</h1>
          <p className="offers__sub">Unlock promotional codes and store discounts on premium electronics.</p>
        </header>
        <div className="offers__grid">
          {coupons.map((c, i) => (
            <OfferCard key={c.code} coupon={c} index={i} />
          ))}
        </div>
        <p className="offers__hint">Paste a code into your bag to apply it. One code per order.</p>
      </section>
      <Newsletter />
    </>
  )
}
