import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../../components/Layout'
import { useAuth } from '../../context/AuthContext'
import { getPatientHistory } from '../../api/patients'

export default function PatientProfile() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const patientId = user?.patientProfile?.id
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(!!patientId)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!patientId) {
      setLoading(false)
      return
    }
    getPatientHistory(patientId)
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [patientId])

  if (!patientId) {
    return (
      <Layout>
        <h1 className="page-title">My Profile</h1>
        <p style={{ color: '#64748b' }}>No patient record linked to your account. Contact the clinic.</p>
        <div className="card" style={{ maxWidth: 400 }}>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div>
      </Layout>
    )
  }

  if (!data) {
    return (
      <Layout>
        {loading && <p>Loading…</p>}
        {error && <p className="error-msg">{error}</p>}
      </Layout>
    )
  }

  const { patient, appointments, prescriptions } = data

  return (
    <Layout>
      <h1 className="page-title">My Profile & History</h1>
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Age:</strong> {patient.age} | <strong>Gender:</strong> {patient.gender}</p>
        <p><strong>Contact:</strong> {patient.contact || '—'}</p>
      </div>
      <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Appointment History</h2>
      <div className="card" style={{ marginBottom: '1rem' }}>
        {appointments.length === 0 ? <p style={{ color: '#64748b' }}>No appointments yet.</p> : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {appointments.map((a) => (
              <li key={a._id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #e2e8f0' }}>
                {new Date(a.date).toLocaleString()} — Dr. {a.doctorId?.name} — {a.status}
              </li>
            ))}
          </ul>
        )}
      </div>
      <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Prescriptions</h2>
      <div className="card">
        {prescriptions.length === 0 ? <p style={{ color: '#64748b' }}>No prescriptions yet.</p> : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {prescriptions.map((p) => (
              <li key={p._id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #e2e8f0' }}>
                {new Date(p.createdAt).toLocaleDateString()} — Dr. {p.doctorId?.name}
                <button type="button" className="btn btn-secondary" style={{ marginLeft: '0.5rem' }} onClick={() => navigate(`/patient/prescriptions/${p._id}`)}>View</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  )
}
