import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { COUPON_CODE, OFFER_DEADLINE_ISO } from '../../data/config'
import { useCountdown } from '../../hooks/useCountdown'
import { PillCta } from '../common/PillCta'
import './LaunchOffer.css'

const pad = (n: number) => String(n).padStart(2, '0')

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for browsers / contexts without the async clipboard API.
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}

export function LaunchOffer() {
  const { days, hours, minutes, seconds, expired } = useCountdown(OFFER_DEADLINE_ISO)
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const onCopy = async () => {
    const ok = await copyText(COUPON_CODE)
    if (!ok) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1800)
  }

  const units = [
    { label: 'DAYS', value: days },
    { label: 'HRS', value: hours },
    { label: 'MIN', value: minutes },
    { label: 'SEC', value: seconds },
  ]

  return (
    <section className="offer container container--bleed" id="offers" aria-labelledby="offer-title">
      <div className="offer__box">
        <div className="offer__content">
          <span className="eyebrow offer__eyebrow">Nexora Launch Special</span>
          <h2 id="offer-title" className="offer__title">
            <span className="offer__big">10% off</span>
            <em className="offer__sub">your first device.</em>
          </h2>
          <p className="offer__desc">Get 10% off on your first order minimum ₹5000.</p>

          <div className="offer__actions">
            <div className="coupon" data-testid="coupon">
              <span className="coupon__code">{COUPON_CODE}</span>
              <button
                type="button"
                className={`coupon__copy ${copied ? 'is-copied' : ''}`}
                onClick={onCopy}
                aria-label={copied ? 'Coupon code copied' : `Copy coupon code ${COUPON_CODE}`}
                data-testid="coupon-copy"
              >
                {copied ? <Check size={16} strokeWidth={2.4} /> : <Copy size={16} />}
              </button>
              <AnimatePresence>
                {copied ? (
                  <motion.span
                    className="coupon__toast"
                    role="status"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    data-testid="coupon-copied"
                  >
                    Copied!
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </div>
            <PillCta to="/shop" variant="light">
              Start Shopping
            </PillCta>
          </div>
        </div>

        <div className="countdown" data-testid="countdown">
          <p className="countdown__label">{expired ? 'OFFER HAS ENDED' : 'OFFER CLOSES IN'}</p>
          <div className="countdown__grid" role="timer" aria-live="off" aria-label={`${days} days ${hours} hours ${minutes} minutes ${seconds} seconds remaining`}>
            {units.map((u) => (
              <div key={u.label} className="countdown__unit">
                <span className="countdown__value tabular" data-testid={`countdown-${u.label.toLowerCase()}`}>
                  {pad(u.value)}
                </span>
                <span className="countdown__unit-label">{u.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
