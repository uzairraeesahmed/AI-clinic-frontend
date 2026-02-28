import Layout from '../../components/Layout'
import { useAuth } from '../../context/AuthContext'

export default function PatientDashboard() {
  const { user } = useAuth()
  return (
    <Layout>
      <h1 className="page-title">My Profile</h1>
      <div className="card" style={{ maxWidth: 400 }}>
        <p><strong>Name:</strong> {user?.name || '—'}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Plan:</strong> {user?.subscriptionPlan || 'free'}</p>
      </div>
    </Layout>
  )
}
