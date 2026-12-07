import { useState } from 'react'
import useTranslation from '../i18n/useTranslation.js'
import isValidPhoneNumber from '../utils/isValidPhoneNumber.js'

// A small switch used for security and notification settings.
function SettingSwitch({ label, description, checked, onChange }) {
  return (
    <div className="setting-switch-row">
      <div>
        <strong>{label}</strong>
        <p>{description}</p>
      </div>
      <button
        type="button"
        className={`setting-switch ${checked ? 'setting-switch--on' : ''}`}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
      >
        <span />
      </button>
    </div>
  )
}

// Manage the demo profile, preferences, security options, and account actions.
export default function SettingsPage({
  user,
  profile: savedProfile,
  profilePhoto,
  onUpdateProfile,
  onUpdateProfilePhoto,
  onDeleteAccount,
}) {
  const t = useTranslation()
  const [profile, setProfile] = useState({
    name: savedProfile.displayName || user,
    email: savedProfile.email || '',
    phone: savedProfile.phone || '',
    currency: savedProfile.currency || 'USD',
    language: savedProfile.language || 'English',
  })
  const [notifications, setNotifications] = useState(savedProfile.notifications)
  const [twoFactor, setTwoFactor] = useState(savedProfile.twoFactorEnabled)
  const [twoFactorDialogOpen, setTwoFactorDialogOpen] = useState(false)
  const [twoFactorMethod, setTwoFactorMethod] = useState(savedProfile.twoFactorMethod)
  const [twoFactorNotice, setTwoFactorNotice] = useState('')
  const [saved, setSaved] = useState(false)
  const [profileError, setProfileError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [photoError, setPhotoError] = useState('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteText, setDeleteText] = useState('')
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState('')

  function updateProfile(event) {
    const { name, value } = event.target
    setProfile({ ...profile, [name]: value })
    setSaved(false)
    if (name === 'name') {
      setProfileError('')
    } else if (name === 'email') {
      setEmailError('')
    } else if (name === 'phone') {
      setPhoneError('')
    }
  }

  function updateNotification(name, value) {
    setNotifications({ ...notifications, [name]: value })
    setSaved(false)
  }

  function saveSettings(event) {
    event.preventDefault()
    const name = profile.name.trim()
    const email = profile.email.trim()
    const phone = profile.phone.trim()
    let hasErrors = false

    if (!name) {
      setProfileError(t('Please enter your name.'))
      hasErrors = true
    } else {
      setProfileError('')
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError(t('Enter a valid email address.'))
      hasErrors = true
    } else {
      setEmailError('')
    }

    if (phone && !isValidPhoneNumber(phone)) {
      setPhoneError(t('Enter a valid phone number.'))
      hasErrors = true
    } else {
      setPhoneError('')
    }

    if (hasErrors) return

    onUpdateProfile({
      displayName: name,
      email,
      phone,
      currency: profile.currency,
      language: profile.language,
      notifications,
      twoFactorEnabled: twoFactor,
      twoFactorMethod,
    })
    setSaved(true)
  }

  function handlePhotoChange(event) {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return

    const supportedTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!supportedTypes.includes(file.type)) {
      setPhotoError(t('Choose a JPG, PNG, or WebP image.'))
      input.value = ''
      return
    }

    if (file.size > 1024 * 1024) {
      setPhotoError(t('Choose an image smaller than 1 MB.'))
      input.value = ''
      return
    }

    const reader = new FileReader()
    reader.onerror = () => {
      setPhotoError(t('The selected image could not be read. Try another file.'))
      input.value = ''
    }
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setPhotoError(t('The selected image could not be read. Try another file.'))
        input.value = ''
        return
      }

      onUpdateProfilePhoto(reader.result)
      setPhotoError('')
      input.value = ''
    }
    reader.readAsDataURL(file)
  }

  function confirmDelete() {
    if (deleteText === 'DELETE') {
      onDeleteAccount()
    }
  }

  function updatePassword(event) {
    event.preventDefault()
    setPasswordDialogOpen(false)
    setPasswordMessage(t('Demo only — the password was not saved or sent anywhere.'))
  }

  function updateTwoFactor(enabled) {
    if (enabled) {
      setTwoFactorDialogOpen(true)
      return
    }

    setTwoFactor(false)
    setTwoFactorNotice(t('Two-factor authentication is disabled in this demo.'))
  }

  function enableDemoTwoFactor() {
    setTwoFactor(true)
    setTwoFactorNotice(t('Demo {method} verification is enabled.', {
      method: t(twoFactorMethod === 'authenticator' ? 'authenticator app' : 'email'),
    }))
    setTwoFactorDialogOpen(false)
  }

  return (
    <div className="dashboard-body">
      <div className="page-heading">
        <div>
          <span className="welcome-label">{t('ACCOUNT PREFERENCES')}</span>
          <h1>{t('Settings')}</h1>
          <p>{t('Manage your profile, security, and notification preferences.')}</p>
        </div>
        <span className="panel-tag">{t('Demo account')}</span>
      </div>

      <form className="settings-layout" onSubmit={saveSettings} noValidate>
        <div className="settings-main">
          <section className="page-panel settings-card">
            <div className="settings-section-heading">
              <span className="settings-section-icon settings-section-icon--blue">01</span>
              <div>
                <h2>{t('Personal information')}</h2>
                <p>{t('Manage your personal information and profile details.')}</p>
              </div>
            </div>

            <div className="profile-details">
              <span className="profile-details-avatar">
                {profilePhoto
                  ? <img src={profilePhoto} alt="" />
                  : profile.name.trim().charAt(0).toUpperCase() || 'U'}
              </span>
              <div>
                <strong>{t('Profile details')}</strong>
                <p>{t('Your name and picture appear in the app header and profile.')}</p>
              </div>
              <label className="profile-photo-button">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  aria-label={t('Upload profile photo')}
                  onChange={handlePhotoChange}
                />
                <span>{t(profilePhoto ? 'Change photo' : 'Upload photo')}</span>
              </label>
              {profilePhoto && (
                <button
                  type="button"
                  className="profile-photo-remove"
                  onClick={() => {
                    onUpdateProfilePhoto('')
                    setPhotoError('')
                  }}
                >
                  {t('Remove')}
                </button>
              )}
            </div>
            <p className="profile-photo-help">{t('JPG, PNG, or WebP · 1 MB maximum · saved in this browser')}</p>
            {photoError && <p className="settings-error" role="alert">{photoError}</p>}

            <div className="settings-fields">
              <label>
                <span>{t('Full name')}</span>
                <input name="name" value={profile.name} onChange={updateProfile} required />
                {profileError && <small className="settings-error">{profileError}</small>}
              </label>
              <label>
                <span>{t('Email address')}</span>
                <input name="email" type="email" value={profile.email} onChange={updateProfile} required />
                {emailError && <small className="settings-error">{emailError}</small>}
              </label>
              <label>
                <span>{t('Phone number')}</span>
                <input name="phone" type="tel" value={profile.phone} onChange={updateProfile} placeholder="+1 (555) 000-0000" />
                {phoneError && <small className="settings-error">{phoneError}</small>}
              </label>
            </div>
          </section>

          <section className="page-panel settings-card">
            <div className="settings-section-heading">
              <span className="settings-section-icon settings-section-icon--purple">02</span>
              <div>
                <h2>{t('Security')}</h2>
                <p>{t('Keep your account and sign-in information safe.')}</p>
              </div>
            </div>

            <SettingSwitch
              label={t('Two-factor authentication')}
              description={twoFactor ? t('Enabled for this demo profile.') : t('Add an extra security step when signing in.')}
              checked={twoFactor}
              onChange={updateTwoFactor}
            />
            {twoFactorNotice && <p className="settings-security-notice" role="status">{twoFactorNotice}</p>}
            <div className="settings-action-row">
              <div>
                <strong>{t('Password settings')}</strong>
                <p>{t('Change your account password.')}</p>
              </div>
              <button
                type="button"
                className="settings-secondary-button"
                onClick={() => {
                  setPasswordMessage('')
                  setPasswordDialogOpen(true)
                }}
              >
                {t('Change password')}
              </button>
            </div>
            {passwordMessage && <p className="settings-success">{passwordMessage}</p>}
          </section>

          <section className="page-panel settings-card">
            <div className="settings-section-heading">
              <span className="settings-section-icon settings-section-icon--cyan">03</span>
              <div>
                <h2>{t('Notifications')}</h2>
                <p>{t('Choose the updates you would like to receive.')}</p>
              </div>
            </div>

            <SettingSwitch
              label={t('Price alerts')}
              description={t('Get notified about major price movements.')}
              checked={notifications.priceAlerts}
              onChange={(value) => updateNotification('priceAlerts', value)}
            />
            <SettingSwitch
              label={t('Weekly portfolio summary')}
              description={t('Receive a weekly overview of your portfolio.')}
              checked={notifications.weeklySummary}
              onChange={(value) => updateNotification('weeklySummary', value)}
            />
            <SettingSwitch
              label={t('Product news')}
              description={t('Hear about new features and platform updates.')}
              checked={notifications.productNews}
              onChange={(value) => updateNotification('productNews', value)}
            />
          </section>

          <section className="page-panel settings-card">
            <div className="settings-section-heading">
              <span className="settings-section-icon settings-section-icon--orange">04</span>
              <div>
                <h2>{t('Regional preferences')}</h2>
                <p>{t('Choose the formats used across your account.')}</p>
              </div>
            </div>

            <div className="settings-fields settings-fields--two">
              <label>
                <span>{t('Display currency')}</span>
                <select name="currency" value={profile.currency} onChange={updateProfile}>
                  <option value="USD">{t('US Dollar (USD)')}</option>
                  <option value="EUR">{t('Euro (EUR)')}</option>
                  <option value="GBP">{t('British Pound (GBP)')}</option>
                </select>
                <small>{t('Demo portfolio and market amounts remain in USD; no currency conversion is applied.')}</small>
              </label>
              <label>
                <span>{t('Language')}</span>
                <select name="language" value={profile.language} onChange={updateProfile}>
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </label>
            </div>
          </section>

          <div className="settings-save-row">
            {saved && <span className="settings-success">{t('Your settings have been saved.')}</span>}
            <button type="submit" className="deposit-button">{t('Save changes')}</button>
          </div>
        </div>

        <aside className="settings-side">
          <section className="page-panel session-card">
            <div className="settings-section-heading">
              <span className="settings-section-icon settings-section-icon--green">✓</span>
              <div>
                <h2>{t('Active session')}</h2>
                <p>{t('Signed in right now')}</p>
              </div>
            </div>
            <div className="session-details">
              <strong>{t('This device')}</strong>
              <span>{t('Windows · Web browser')}</span>
              <span className="session-status"><i /> {t('Current session')}</span>
            </div>
          </section>

          <section className="danger-card">
            <span className="danger-eyebrow">{t('DANGER ZONE')}</span>
            <h2>{t('Delete account')}</h2>
            <p>{t('Remove this demo account from the current session. This action cannot be undone.')}</p>
            <button type="button" className="delete-account-button" onClick={() => setDeleteDialogOpen(true)}>
              {t('Delete account')}
            </button>
            <small>{t('This demo does not store real account data.')}</small>
          </section>
        </aside>
      </form>

      {deleteDialogOpen && (
        <div className="settings-modal-backdrop">
          <section
            className="settings-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            aria-describedby="delete-description"
          >
            <span className="delete-modal-icon">!</span>
            <h2 id="delete-title">{t('Delete this account?')}</h2>
            <p id="delete-description">
              {t('You will be signed out of the demo account. Type DELETE to confirm.')}
            </p>
            <label>
              <span>{t('Confirmation')}</span>
              <input
                value={deleteText}
                onChange={(event) => setDeleteText(event.target.value)}
                placeholder={t('Type DELETE')}
                autoFocus
              />
            </label>
            <div className="settings-modal-actions">
              <button type="button" className="settings-secondary-button" onClick={() => {
                setDeleteDialogOpen(false)
                setDeleteText('')
              }}>
                {t('Cancel')}
              </button>
              <button
                type="button"
                className="delete-account-button"
                disabled={deleteText !== 'DELETE'}
                onClick={confirmDelete}
              >
                {t('Delete account')}
              </button>
            </div>
          </section>
        </div>
      )}

      {passwordDialogOpen && (
        <div className="settings-modal-backdrop">
          <section
            className="settings-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="password-title"
          >
            <h2 id="password-title">{t('Change password')}</h2>
            <p>{t('This is a demo interface only. Do not enter a real or reused password; nothing is saved or sent.')}</p>
            <form onSubmit={updatePassword}>
              <label>
                <span>{t('Sample password')}</span>
                <input type="password" minLength="8" placeholder={t('Enter a sample value')} required autoFocus />
              </label>
              <div className="settings-modal-actions">
                <button type="button" className="settings-secondary-button" onClick={() => setPasswordDialogOpen(false)}>
                  {t('Cancel')}
                </button>
                <button type="submit" className="deposit-button">{t('Update password')}</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {twoFactorDialogOpen && (
        <div className="settings-modal-backdrop">
          <section
            className="settings-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="two-factor-title"
            aria-describedby="two-factor-description"
          >
            <span className="settings-section-icon settings-section-icon--purple">2FA</span>
            <h2 id="two-factor-title">{t('Set up two-factor authentication')}</h2>
            <p id="two-factor-description">
              {t('Choose a demo method. This preview does not connect to an authenticator or send messages.')}
            </p>
            <label>
              <span>{t('Demo verification method')}</span>
              <select value={twoFactorMethod} onChange={(event) => setTwoFactorMethod(event.target.value)}>
                <option value="authenticator">{t('Authenticator app')}</option>
                <option value="email">{t('Email verification')}</option>
              </select>
            </label>
            <div className="two-factor-steps">
              <strong>{t('What happens in a real setup?')}</strong>
              <span>{t('1. Connect your chosen verification method.')}</span>
              <span>{t('2. Confirm it with a one-time code.')}</span>
              <span>{t('3. Keep recovery options in a safe place.')}</span>
            </div>
            <p className="two-factor-demo-warning">
              {t('Demo only: no code, recovery key, or financial credential is collected.')}
            </p>
            <div className="settings-modal-actions">
              <button type="button" className="settings-secondary-button" onClick={() => setTwoFactorDialogOpen(false)}>
                {t('Cancel')}
              </button>
              <button type="button" className="deposit-button" onClick={enableDemoTwoFactor}>
                {t('Enable demo 2FA')}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
