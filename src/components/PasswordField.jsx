import { useState } from 'react'
import useTranslation from '../i18n/useTranslation.js'

function EyeIcon({ open }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {open ? (
        <>
          <path d="M2.5 12s3.5-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.5 5.5-9.5 5.5S2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.5" />
        </>
      ) : (
        <>
          <path d="M3 3l18 18M10.6 6.7A9.7 9.7 0 0 1 12 6.5c6 0 9.5 5.5 9.5 5.5a15 15 0 0 1-3 3.2M6.2 6.9A15 15 0 0 0 2.5 12s3.5 5.5 9.5 5.5c1.1 0 2.1-.2 3-.5" />
          <path d="M9.8 9.8a3.1 3.1 0 0 0 4.4 4.4" />
        </>
      )}
    </svg>
  )
}

export default function PasswordField({
  label = 'Password',
  value,
  onChange,
  error,
  placeholder = 'Enter your password',
}) {
  const [visible, setVisible] = useState(false)
  const t = useTranslation()

  return (
    <label className="field">
      <span>{t(label)}</span>
      <div className={`input-wrap ${error ? 'input-wrap--error' : ''}`}>
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={t(placeholder)}
        />
        <button
          type="button"
          className="eye-button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? t('Hide password') : t('Show password')}
        >
          <EyeIcon open={visible} />
        </button>
      </div>
      {error && <small className="field-error">{error}</small>}
    </label>
  )
}
