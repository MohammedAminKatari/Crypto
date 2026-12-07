import { useEffect, useState } from 'react'
import AuthContext from './authContext.js'
import { createDemoSession, readDemoProfile, saveDemoProfile } from '../services/demoAccount.js'
import { getLocaleCode, translate } from '../i18n/messages.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(readDemoProfile)

  useEffect(() => {
    document.documentElement.lang = getLocaleCode(profile.language)
    document.title = translate('Crypto — Investment Platform', profile.language)
  }, [profile.language])

  function login(profileUpdates = {}) {
    const storedProfile = readDemoProfile()
    const session = createDemoSession(profileUpdates.displayName || storedProfile.displayName)
    const nextProfile = { ...storedProfile, ...profileUpdates, displayName: session.displayName }
    saveDemoProfile(nextProfile)
    setProfile(nextProfile)
    setUser(session.displayName)
  }

  function logout() {
    setUser(null)
  }

  function updateProfile(profileUpdates) {
    const currentProfile = readDemoProfile()
    const nextProfile = {
      ...currentProfile,
      ...profileUpdates,
      displayName: (profileUpdates.displayName ?? currentProfile.displayName).trim(),
    }
    saveDemoProfile(nextProfile)
    setProfile(nextProfile)
    setUser(nextProfile.displayName)
  }

  function updateProfilePhoto(photo) {
    const nextProfile = { ...readDemoProfile(), photo }
    saveDemoProfile(nextProfile)
    setProfile(nextProfile)
  }

  const value = {
    user,
    profile,
    profilePhoto: profile.photo,
    language: profile.language,
    login,
    logout,
    updateProfile,
    updateProfilePhoto,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
