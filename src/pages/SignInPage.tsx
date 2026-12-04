import { AnimatePresence, motion } from 'framer-motion'
import { Eye, EyeOff, Info, Lock, Mail } from 'lucide-react'
import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import './SignInPage.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Sign-in screen (layout per the team's notes). There is no account backend in this build:
 * the form validates in the browser only — nothing is sent anywhere and the password is never stored.
 */
export function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [submitted, setSubmitted] = useState(false)
  const emailId = useId()
  const passId = useId()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!EMAIL_RE.test(email.trim())) next.email = 'Enter a valid email address.'
    if (password.length < 6) next.password = 'Password must be at least 6 characters.'
    setErrors(next)
    if (Object.keys(next).length) return
    setPassword('')
    setSubmitted(true)
  }

  return (
    <section className="page signin" data-testid="signin-page">
      <div className="signin__glow" aria-hidden="true" />
      <motion.div
        className="signin__card"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/" className="signin__logo" aria-label="nexora home">
          <span className="signin__mark" aria-hidden="true">
            N
          </span>
        </Link>
        <h1 className="signin__title">Welcome back</h1>
        <p className="signin__sub">Sign in to your nexora account</p>

        <AnimatePresence mode="wait" initial={false}>
          {submitted ? (
            <motion.div
              key="done"
              className="signin__notice"
              role="status"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              data-testid="signin-notice"
            >
              <Info size={18} aria-hidden="true" />
              <p>
                Accounts aren't live yet, so you haven't been signed in. Nothing was sent or saved. Your bag and wishlist
                are kept on this device.
              </p>
              <button type="button" onClick={() => setSubmitted(false)}>
                Back
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" className="signin__form" onSubmit={submit} noValidate exit={{ opacity: 0 }}>
              <label className="signin__label" htmlFor={emailId}>
                Email address
              </label>
              <div className={`signin__field ${errors.email ? 'is-error' : ''}`}>
                <Mail size={18} aria-hidden="true" />
                <input
                  id={emailId}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((x) => ({ ...x, email: undefined }))
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${emailId}-err` : undefined}
                  data-testid="signin-email"
                />
              </div>
              {errors.email ? (
                <p id={`${emailId}-err`} className="signin__error">
                  {errors.email}
                </p>
              ) : null}

              <div className="signin__label-row">
                <label className="signin__label" htmlFor={passId}>
                  Password
                </label>
                <Link to="/info/faq" className="signin__forgot">
                  Forgot password?
                </Link>
              </div>
              <div className={`signin__field ${errors.password ? 'is-error' : ''}`}>
                <Lock size={18} aria-hidden="true" />
                <input
                  id={passId}
                  type={show ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors((x) => ({ ...x, password: undefined }))
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? `${passId}-err` : undefined}
                  data-testid="signin-password"
                />
                <button
                  type="button"
                  className="signin__eye"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? 'Hide password' : 'Show password'}
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password ? (
                <p id={`${passId}-err`} className="signin__error">
                  {errors.password}
                </p>
              ) : null}

              <button type="submit" className="signin__submit" data-testid="signin-submit">
                Sign in
              </button>
              <p className="signin__alt">
                New to nexora? <Link to="/info/create-account">Create an account</Link>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
