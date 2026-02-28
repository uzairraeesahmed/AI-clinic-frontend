import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Home() {
  const navigate = useNavigate()
  const { user, loading, isAuthenticated } = useAuth()

  useEffect(() => {
    if (loading) return
    if (!isAuthenticated) {
      navigate('/login', { replace: true })
      return
    }
    const role = user?.role || 'patient'
    navigate(role === 'admin' ? '/admin' : role === 'doctor' ? '/doctor' : role === 'receptionist' ? '/receptionist' : '/patient', { replace: true })
  }, [loading, isAuthenticated, user?.role, navigate])

  if (loading) return null
  return null
}
