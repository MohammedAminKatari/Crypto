import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import useAuth from '../context/useAuth.js'

export default function Dashboard() {
  const { user, profile, profilePhoto, logout, updateProfile, updateProfilePhoto } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [marketSearch, setMarketSearch] = useState('')
  const navigate = useNavigate()

  return (
    <div className="dashboard">
      <Sidebar
        onMenuClose={() => setSidebarOpen(false)}
        isOpen={sidebarOpen}
        user={user}
        profilePhoto={profilePhoto}
        onLogout={logout}
      />
      <main className="main-content">
        <Navbar
          user={user}
          profilePhoto={profilePhoto}
          search={marketSearch}
          onSearchChange={setMarketSearch}
          onSearchSubmit={(event) => {
            event.preventDefault()
            navigate('/markets')
          }}
          onSearchSelect={() => navigate('/markets')}
          onMenuOpen={() => setSidebarOpen(true)}
        />
        <Outlet context={{
          searchText: marketSearch,
          onSearchChange: setMarketSearch,
          user,
          profilePhoto,
          profile,
          updateProfile,
          updateProfilePhoto,
          onLogout: logout,
        }} />
      </main>
    </div>
  )
}
