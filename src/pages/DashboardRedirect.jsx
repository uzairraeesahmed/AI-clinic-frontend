import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function DashboardRedirect() {
  const { user, loading } = useAuth()
  if (loading) return null
  const role = user?.role || 'patient'
  return <Navigate to={`/${role}`} replace />
}
