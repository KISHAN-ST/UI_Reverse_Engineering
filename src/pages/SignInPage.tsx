import { motion } from 'framer-motion'
import { Eye, EyeOff, Lock, LogOut, Mail } from 'lucide-react'
import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DEMO_USER, useAuthStore } from '../store/useAuthStore'
import { useUiStore } from '../store/useUiStore'
import './SignInPage.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Sign-in screen (layout per the team's notes). No backend: only the published demo account
 * signs in (checked in the browser); nothing is sent anywhere and the password is never stored.
 */
export function SignInPage() {
  const user = useAuthStore((st) => st.user)
  const signIn = useAuthStore((st) => st.signIn)
  const signOut = useAuthStore((st) => st.signOut)
  const navigate = useNavigate()
  const showToast = useUiStore((st) => st.showToast)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({})
  const emailId = useId()
  const passId = useId()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!EMAIL_RE.test(email.trim())) next.email = 'Enter a valid email address.'
    if (password.length < 6) next.password = 'Password must be at least 6 characters.'
    if (!next.email && !next.password && !signIn(email, password)) {
      next.form = 'Email or password is incorrect. Use the demo account below.'
    }
    setErrors(next)
    setPassword('')
    if (Object.keys(next).length) return
    showToast(`Welcome back, ${DEMO_USER.name}`)
    navigate('/')
  }

  const fillDemo = () => {
    setEmail(DEMO_USER.email)
    setPassword(DEMO_USER.password)
    setErrors({})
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

        {user ? (
          <div className="signin__signed" data-testid="signin-signed">
            <h1 className="signin__title">Hi, {user.name}</h1>
            <p className="signin__sub">You're signed in as {user.email}</p>
            <Link to="/" className="signin__submit signin__submit--link">
              Continue shopping
            </Link>
            <button type="button" className="signin__out" onClick={signOut} data-testid="signout">
              <LogOut size={15} aria-hidden="true" /> Sign out
            </button>
          </div>
        ) : (
          <>
            <h1 className="signin__title">Welcome back</h1>
            <p className="signin__sub">Sign in to your nexora account</p>

            <form className="signin__form" onSubmit={submit} noValidate>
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
                    if (errors.email || errors.form) setErrors((x) => ({ ...x, email: undefined, form: undefined }))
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
                    if (errors.password || errors.form) setErrors((x) => ({ ...x, password: undefined, form: undefined }))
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
              {errors.form ? (
                <p className="signin__error signin__error--form" role="alert" data-testid="signin-form-error">
                  {errors.form}
                </p>
              ) : null}

              <button type="submit" className="signin__submit" data-testid="signin-submit">
                Sign in
              </button>
              <p className="signin__alt">
                Don't have an account? <Link to="/info/create-account">Create an account</Link>
              </p>
              <button type="button" className="signin__demo" onClick={fillDemo} data-testid="signin-demo">
                <span className="signin__demo-label">Demo user</span>
                <span>
                  {DEMO_USER.email} <span aria-hidden="true">|</span> Pass: {DEMO_USER.password}
                </span>
              </button>
            </form>
          </>
        )}
      </motion.div>
    </section>
  )
}
