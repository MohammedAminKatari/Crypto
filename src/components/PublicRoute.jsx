import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuth from '../context/useAuth.js'

export default function PublicRoute() {
  const { user } = useAuth()
  const location = useLocation()
  const destination = location.state?.from?.pathname || '/dashboard'
  return user ? <Navigate to={destination} replace /> : <Outlet />
}
