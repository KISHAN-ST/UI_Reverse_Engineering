import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useId, useState } from 'react'
import './Newsletter.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * "The Drop" newsletter sign-up. Validates and confirms on the client only:
 * there is no subscription backend in Phase 1, and the address is not stored or sent anywhere.
 */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')
  const inputId = useId()
  const msgId = useId()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setState('error')
      return
    }
    setState('done')
  }

  return (
    <section className="drop" aria-labelledby="drop-title" data-testid="newsletter">
      <div className="drop__inner container container--bleed">
        <div className="drop__copy">
          <span className="eyebrow">The Drop</span>
          <h2 id="drop-title" className="drop__title">
            One email a week.
            <em>Only when it's worth it.</em>
          </h2>
        </div>

        <div className="drop__form-wrap">
          <AnimatePresence mode="wait" initial={false}>
            {state === 'done' ? (
              <motion.p
                key="done"
                className="drop__done"
                role="status"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                data-testid="newsletter-done"
              >
                <span className="drop__done-icon" aria-hidden="true">
                  <Check size={18} strokeWidth={2.6} />
                </span>
                You're on the list. See you in the next drop.
              </motion.p>
            ) : (
              <motion.form
                key="form"
                className="drop__form"
                onSubmit={submit}
                noValidate
                exit={{ opacity: 0, y: -10 }}
              >
                <label htmlFor={inputId} className="visually-hidden">
                  Email address
                </label>
                <input
                  id={inputId}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (state === 'error') setState('idle')
                  }}
                  aria-invalid={state === 'error'}
                  aria-describedby={msgId}
                  data-testid="newsletter-input"
                />
                <button type="submit" className="drop__submit" aria-label="Subscribe" data-testid="newsletter-submit">
                  <ArrowRight size={18} strokeWidth={2.2} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
          <p id={msgId} className={`drop__note ${state === 'error' ? 'is-error' : ''}`} aria-live="polite">
            {state === 'error'
              ? 'Please enter a valid email address.'
              : 'New launches, restocks and the occasional honest "skip this one". Unsubscribe any time.'}
          </p>
        </div>
      </div>
    </section>
  )
}
