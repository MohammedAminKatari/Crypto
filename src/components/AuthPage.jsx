import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Brand from './Brand.jsx'
import PasswordField from './PasswordField.jsx'
import useAuth from '../context/useAuth.js'
import useTranslation from '../i18n/useTranslation.js'
import isValidPhoneNumber from '../utils/isValidPhoneNumber.js'

function AuthVisual({ t }) {
  return (
    <aside className="auth-visual">
      <Brand />
      <div className="visual-content">
        <div className="crypto-orbit orbit-one"><span>₿</span></div>
        <div className="crypto-orbit orbit-two"><span>◆</span></div>
        <div className="visual-copy">
          <span className="eyebrow">{t('INVEST SMARTER')}</span>
          <h2>{t('The future of finance is')} <em>{t('in your hands')}</em></h2>
          <p>{t('Trade, invest and grow your portfolio with confidence.')}</p>
        </div>
      </div>
    </aside>
  )
}

export default function AuthPage({ view }) {
  const navigate = useNavigate()
  const { login } = useAuth()
  const t = useTranslation()
  const [values, setValues] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [remember, setRemember] = useState(true)
  const [terms, setTerms] = useState(false)

  const update = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
  }

  const navigateToAuthView = (nextView) => {
    navigate(nextView === 'forgot' ? '/forgot-password' : `/${nextView}`)
  }

  const validate = () => {
    const next = {}
    if (view === 'register' && values.name.trim().length < 2) next.name = t('Please enter your full name')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = t('Enter a valid email address.')
    if (view === 'register' && !isValidPhoneNumber(values.phone)) {
      next.phone = t(values.phone.trim() ? 'Enter a valid phone number.' : 'Phone number is required.')
    }
    if (view !== 'forgot' && values.password.length < 6) next.password = t('Password must be at least 6 characters')
    if (view === 'register' && values.confirm !== values.password) next.confirm = t('Passwords do not match')
    if (view === 'register' && !terms) next.terms = t('Please accept the terms')
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (validate()) setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="auth-page">
        <AuthVisual t={t} />
        <main className="auth-panel">
          <div className="auth-card success-card">
            <div className="success-icon">✓</div>
            <h1>{t(view === 'forgot' ? 'Check your inbox' : view === 'register' ? 'Account created' : 'Welcome back')}</h1>
            <p>{view === 'forgot'
              ? t('We sent a recovery link to {email}.', { email: values.email })
              : t('You are signed in and ready to manage your portfolio.')}</p>
            <button
              className="primary-button"
              onClick={() => view === 'forgot'
                ? navigateToAuthView('login')
                : login({
                  email: values.email.trim(),
                  ...(view === 'register' ? {
                    displayName: values.name.trim(),
                    phone: values.phone.trim(),
                  } : {}),
                })}
            >
              {t(view === 'forgot' ? 'Back to sign in' : 'Continue to dashboard')}
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <AuthVisual t={t} />
      <main className="auth-panel">
        <div className="mobile-brand"><Brand /></div>
        <div className={`auth-card ${view === 'register' ? 'auth-card--register' : ''}`}>
          {view !== 'forgot' ? (
            <div className="auth-tabs">
              <button className={view === 'login' ? 'active' : ''} onClick={() => navigateToAuthView('login')}>{t('Sign in')}</button>
              <button className={view === 'register' ? 'active' : ''} onClick={() => navigateToAuthView('register')}>{t('Create account')}</button>
            </div>
          ) : (
            <button className="back-button" onClick={() => navigateToAuthView('login')}>{t('← Back to sign in')}</button>
          )}

          <h1>{t(view === 'login' ? 'Welcome back' : view === 'register' ? 'Create your account' : 'Reset your password')}</h1>
          <p className="auth-subtitle">
            {t(view === 'login' ? 'Sign in to manage your crypto portfolio.' : view === 'register' ? 'Start your crypto investment journey today.' : 'Enter your email and we’ll send you a reset link.')}
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {view === 'register' && (
              <label className="field">
                <span>{t('Full name')}</span>
                <div className={`input-wrap ${errors.name ? 'input-wrap--error' : ''}`}>
                  <input value={values.name} onChange={update('name')} placeholder={t('Julie Reiley')} autoComplete="name" />
                </div>
                {errors.name && <small className="field-error">{errors.name}</small>}
              </label>
            )}
            <label className="field">
              <span>{t('Email address')}</span>
              <div className={`input-wrap ${errors.email ? 'input-wrap--error' : ''}`}>
                <input type="email" value={values.email} onChange={update('email')} placeholder="name@example.com" autoComplete="email" />
              </div>
              {errors.email && <small className="field-error">{errors.email}</small>}
            </label>

            {view === 'register' && (
              <label className="field">
                <span>{t('Phone number')}</span>
                <div className={`input-wrap ${errors.phone ? 'input-wrap--error' : ''}`}>
                  <input
                    type="tel"
                    value={values.phone}
                    onChange={update('phone')}
                    placeholder="+1 (555) 000-0000"
                    autoComplete="tel"
                    required
                  />
                </div>
                {errors.phone && <small className="field-error">{errors.phone}</small>}
              </label>
            )}

            {view !== 'forgot' && (
              <PasswordField value={values.password} onChange={update('password')} error={errors.password} />
            )}
            {view === 'register' && (
              <PasswordField
                label="Confirm password"
                value={values.confirm}
                onChange={update('confirm')}
                error={errors.confirm}
                placeholder="Repeat your password"
              />
            )}

            {view === 'login' && (
              <div className="form-options">
                <label className="check-label">
                  <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
                  <span className="custom-check">✓</span>{t('Remember me')}
                </label>
                <button type="button" className="text-button" onClick={() => navigateToAuthView('forgot')}>{t('Forgot password?')}</button>
              </div>
            )}
            {view === 'register' && (
              <label className="terms-label">
                <input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} />
                <span>{t('I agree to the')} <button type="button">{t('Terms of Service')}</button> {t('and')} <button type="button">{t('Privacy Policy')}</button></span>
              </label>
            )}
            {errors.terms && <small className="field-error terms-error">{errors.terms}</small>}

            <button type="submit" className="primary-button">
              {t(view === 'login' ? 'Sign in' : view === 'register' ? 'Create account' : 'Send reset link')}
            </button>
          </form>

          {view !== 'forgot' && (
            <>
              <div className="divider"><span>{t('or continue with')}</span></div>
              <div className="social-row">
                <button type="button" onClick={() => login()} aria-label={t('Continue with Google')}><b className="google-g">G</b>Google</button>
                <button type="button" onClick={() => login()} aria-label={t('Continue with Apple')}><span className="apple-icon">●</span>Apple</button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
