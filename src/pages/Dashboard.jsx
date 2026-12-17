import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Sidebar from '../components/Sidebar.jsx'
export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  return (
    <div className="dashboard">
      <Sidebar
        onMenuClose={() => setSidebarOpen(false)}
        isOpen={sidebarOpen}
      />
      <main className="main-content">
        <Navbar
          search={search}
          onSearchChange={setSearch}
          onSearchSubmit={(event) => {
            event.preventDefault()
            navigate('/courses')
          }}
          onMenuOpen={() => setSidebarOpen(true)}
        />
        <Outlet />
      </main>
    </div>
  )
}
