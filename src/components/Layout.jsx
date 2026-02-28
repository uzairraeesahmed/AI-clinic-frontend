import { useState, useRef } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { uploadFile, updateMyProfile } from '../api/upload'
import './Layout.css'

const icons = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>
  ),
  patients: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  appointments: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
  ),
  prescriptions: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
  ),
  ai: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 0-4 4v2h8V6a4 4 0 0 0-4-4Z"/><path d="M4 10a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Z"/><path d="M9 14h6"/></svg>
  ),
  users: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  profile: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  signout: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
  ),
}

const navByRole = {
  admin: [
    { to: '/admin', label: 'Dashboard', icon: icons.dashboard },
    { to: '/admin/patients', label: 'Patients', icon: icons.patients },
    { to: '/admin/appointments', label: 'Appointments', icon: icons.appointments },
    { to: '/admin/users', label: 'Users & Plans', icon: icons.users },
  ],
  doctor: [
    { to: '/doctor', label: 'Dashboard', icon: icons.dashboard },
    { to: '/doctor/patients', label: 'Patients', icon: icons.patients },
    { to: '/doctor/appointments', label: 'Schedule', icon: icons.appointments },
    { to: '/doctor/prescriptions', label: 'Prescriptions', icon: icons.prescriptions },
    { to: '/doctor/ai', label: 'AI Assistant', icon: icons.ai },
  ],
  receptionist: [
    { to: '/receptionist', label: 'Dashboard', icon: icons.dashboard },
    { to: '/receptionist/patients', label: 'Patients', icon: icons.patients },
    { to: '/receptionist/appointments', label: 'Appointments', icon: icons.appointments },
  ],
  patient: [
    { to: '/patient', label: 'Dashboard', icon: icons.dashboard },
    { to: '/patient/profile', label: 'Profile & History', icon: icons.profile },
    { to: '/patient/appointments', label: 'Appointments', icon: icons.appointments },
    { to: '/patient/prescriptions', label: 'Prescriptions', icon: icons.prescriptions },
  ],
}

export default function Layout({ children }) {
  const { user, signOut, refreshUser } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef(null)
  const role = user?.role || 'patient'
  const links = navByRole[role] || []

  async function handleAvatarChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const { data } = await uploadFile(file, { type: 'avatar' })
      await updateMyProfile({ avatarUrl: data.url })
      await refreshUser()
    } catch (err) {
      console.error(err)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  function handleLogout() {
    signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div className="layout">
      <aside className={`layout-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <span className="sidebar-logo">AI Clinic</span>
          <button type="button" className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        <nav className="sidebar-nav">
          {links.map(({ to, label, icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} end={to === `/${role}`} title={label}>
              <span className="sidebar-link-icon" aria-hidden>{icon}</span>
              <span className="sidebar-link-text">{label}</span>
              <span className="sidebar-tooltip" role="tooltip">{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <label className="sidebar-avatar-wrap" title="Change profile photo">
            <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/gif,image/webp" onChange={handleAvatarChange} className="sidebar-avatar-input" />
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="" className="sidebar-avatar" />
            ) : (
              <span className="sidebar-avatar placeholder">{user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'}</span>
            )}
            {uploading && <span className="sidebar-avatar-loading">…</span>}
          </label>
          <span className="sidebar-user">{user?.name || user?.email}</span>
          <span className="sidebar-role">{role}</span>
          <button type="button" className="sidebar-logout" onClick={handleLogout} title="Sign out">
            <span className="sidebar-link-icon" aria-hidden>{icons.signout}</span>
            <span className="sidebar-logout-text">Sign out</span>
            <span className="sidebar-tooltip" role="tooltip">Sign out</span>
          </button>
        </div>
      </aside>
      <main className="layout-main">
        {children}
      </main>
    </div>
  )
}
