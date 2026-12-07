import { Navigate, Route, Routes, useOutletContext } from 'react-router-dom'
import './styles/app.css'
import Dashboard from './pages/Dashboard.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Login from './pages/Login.jsx'
import OverviewPage from './pages/OverviewPage.jsx'
import PortfolioPage from './pages/PortfolioPage.jsx'
import MarketsPage from './pages/MarketsPage.jsx'
import TransactionsPage from './pages/TransactionsPage.jsx'
import DiscoverPage from './pages/DiscoverPage.jsx'
import NotificationsPage from './pages/NotificationsPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import Register from './pages/Register.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import PublicRoute from './components/PublicRoute.jsx'
import WalletPage from './pages/WalletPage.jsx'

function OverviewRoute() {
  const { user } = useOutletContext()
  return <OverviewPage user={user} />
}

function SettingsRoute() {
  const { user, profile, profilePhoto, updateProfile, updateProfilePhoto, onLogout } = useOutletContext()
  return (
    <SettingsPage
      user={user}
      profile={profile}
      profilePhoto={profilePhoto}
      onUpdateProfile={updateProfile}
      onUpdateProfilePhoto={updateProfilePhoto}
      onDeleteAccount={onLogout}
    />
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<Dashboard />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<OverviewRoute />} />
          <Route path="wallet" element={<WalletPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="markets" element={<MarketsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="discover" element={<DiscoverPage />} />
          <Route path="settings" element={<SettingsRoute />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
