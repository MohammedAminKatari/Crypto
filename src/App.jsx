import { useLocation } from 'react-router-dom'
import AdminDashboard from './components/AdminDashboard.jsx'
import SchoolWebsite from './components/SchoolWebsite.jsx'
import './styles/app.css'

export default function App() {
  const { pathname } = useLocation()
  return pathname.startsWith('/admin') ? <AdminDashboard /> : <SchoolWebsite />
}
