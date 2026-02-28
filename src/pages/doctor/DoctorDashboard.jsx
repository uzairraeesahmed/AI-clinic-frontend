import { useEffect, useState } from 'react'
import Layout from '../../components/Layout'
import { doctorDashboard } from '../../api/analytics'

export default function DoctorDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    doctorDashboard()
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <Layout>
      <h1 className="page-title">Doctor Dashboard</h1>
      {loading && <p>Loading…</p>}
      {error && <p className="error-msg">{error}</p>}
      {data && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
          <div className="card">
            <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Today&apos;s Appointments</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0d9488' }}>{data.dailyAppointments}</div>
          </div>
          <div className="card">
            <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Monthly Appointments</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0d9488' }}>{data.monthlyAppointments}</div>
          </div>
          <div className="card">
            <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Prescriptions Written</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0d9488' }}>{data.prescriptionCount}</div>
          </div>
        </div>
      )}
    </Layout>
  )
}
