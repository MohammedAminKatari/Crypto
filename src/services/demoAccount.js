const DEMO_USER_NAME = 'Julie Reiley'
const DEMO_PROFILE_NAME_KEY = 'crypto-demo-profile-name'
const DEMO_PROFILE_PHOTO_KEY = 'crypto-demo-profile-photo'
const DEMO_PROFILE_EMAIL_KEY = 'crypto-demo-profile-email'
const DEMO_PROFILE_PHONE_KEY = 'crypto-demo-profile-phone'
const DEMO_PROFILE_CURRENCY_KEY = 'crypto-demo-profile-currency'
const DEMO_PROFILE_LANGUAGE_KEY = 'crypto-demo-profile-language'
const DEMO_PROFILE_NOTIFICATIONS_KEY = 'crypto-demo-profile-notifications'
const DEMO_PROFILE_TWO_FACTOR_KEY = 'crypto-demo-profile-two-factor'
const DEMO_PROFILE_TWO_FACTOR_METHOD_KEY = 'crypto-demo-profile-two-factor-method'
const DEFAULT_NOTIFICATIONS = {
  priceAlerts: true,
  weeklySummary: true,
  productNews: false,
}

// Demo account preferences stay in this browser and are never sent to a server.
export function readDemoProfile() {
  const displayName = localStorage.getItem(DEMO_PROFILE_NAME_KEY) || DEMO_USER_NAME
  const savedLanguage = localStorage.getItem(DEMO_PROFILE_LANGUAGE_KEY)
  const savedNotifications = localStorage.getItem(DEMO_PROFILE_NOTIFICATIONS_KEY)

  return {
    displayName,
    photo: localStorage.getItem(DEMO_PROFILE_PHOTO_KEY) || '',
    email: localStorage.getItem(DEMO_PROFILE_EMAIL_KEY)
      ?? (displayName === DEMO_USER_NAME ? 'julie@example.com' : ''),
    phone: localStorage.getItem(DEMO_PROFILE_PHONE_KEY) || '',
    currency: localStorage.getItem(DEMO_PROFILE_CURRENCY_KEY) || 'USD',
    language: ['English', 'Spanish', 'French'].includes(savedLanguage) ? savedLanguage : 'English',
    notifications: savedNotifications ? JSON.parse(savedNotifications) : DEFAULT_NOTIFICATIONS,
    twoFactorEnabled: localStorage.getItem(DEMO_PROFILE_TWO_FACTOR_KEY) !== 'false',
    twoFactorMethod: localStorage.getItem(DEMO_PROFILE_TWO_FACTOR_METHOD_KEY) || 'authenticator',
  }
}

export function saveDemoProfile(profile) {
  localStorage.setItem(DEMO_PROFILE_NAME_KEY, profile.displayName)
  localStorage.setItem(DEMO_PROFILE_EMAIL_KEY, profile.email || '')
  localStorage.setItem(DEMO_PROFILE_PHONE_KEY, profile.phone || '')
  localStorage.setItem(DEMO_PROFILE_CURRENCY_KEY, profile.currency || 'USD')
  localStorage.setItem(DEMO_PROFILE_LANGUAGE_KEY, profile.language || 'English')
  localStorage.setItem(
    DEMO_PROFILE_NOTIFICATIONS_KEY,
    JSON.stringify(profile.notifications || DEFAULT_NOTIFICATIONS),
  )
  localStorage.setItem(DEMO_PROFILE_TWO_FACTOR_KEY, String(profile.twoFactorEnabled ?? true))
  localStorage.setItem(
    DEMO_PROFILE_TWO_FACTOR_METHOD_KEY,
    profile.twoFactorMethod || 'authenticator',
  )
  if (profile.photo) {
    localStorage.setItem(DEMO_PROFILE_PHOTO_KEY, profile.photo)
  } else {
    localStorage.removeItem(DEMO_PROFILE_PHOTO_KEY)
  }
}

// This only creates in-memory demo auth state; no credentials or requests are used.
export function createDemoSession(displayName) {
  return {
    displayName: displayName?.trim() || DEMO_USER_NAME,
  }
}
