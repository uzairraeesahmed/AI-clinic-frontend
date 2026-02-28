import { useEffect, useState } from 'react'
import Layout from '../../components/Layout'
import { adminDashboard } from '../../api/analytics'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const COLORS = ['#0d9488', '#0f766e', '#14b8a6', '#5eead4']

export default function AdminDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    adminDashboard()
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <Layout>
      <h1 className="page-title">Admin Dashboard</h1>
      {loading && <p>Loading analytics…</p>}
      {error && <p className="error-msg">{error}</p>}
      {data && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="card">
              <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Total Patients</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0d9488' }}>{data.totalPatients}</div>
            </div>
            <div className="card">
              <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Doctors</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0d9488' }}>{data.totalDoctors}</div>
            </div>
            <div className="card">
              <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Appointments</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0d9488' }}>{data.totalAppointments}</div>
            </div>
            <div className="card">
              <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Prescriptions</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0d9488' }}>{data.prescriptionsCount}</div>
            </div>
            <div className="card">
              <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Revenue (simulated)</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0d9488' }}>${data.revenue}</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="card">
              <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Appointments by Status</h3>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={Object.entries(data.appointmentsByStatus || {}).map(([name, value]) => ({ name, value }))}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {Object.keys(data.appointmentsByStatus || {}).map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Most Common Diagnoses</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={(data.commonDiagnoses || []).slice(0, 8)} margin={{ top: 5, right: 5, left: 5, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="_id" angle={-35} textAnchor="end" height={60} tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0d9488" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </Layout>
  )
}
