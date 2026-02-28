import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import { getPatientHistory } from '../api/patients'
import { useAuth } from '../context/AuthContext'

const basePath = (role) => (role === 'admin' ? '/admin' : role === 'doctor' ? '/doctor' : '/receptionist')

export default function PatientDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const role = user?.role
  const canEdit = role === 'admin' || role === 'receptionist' || (role === 'patient' && user?.patientProfile?.id === id)

  useEffect(() => {
    getPatientHistory(id)
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (!data) {
    return (
      <Layout>
        {loading && <p>Loading…</p>}
        {error && <p className="error-msg">{error}</p>}
      </Layout>
    )
  }

  const { patient, appointments, prescriptions } = data
  const backPath = role === 'patient' ? '/patient' : `${basePath(role)}/patients`

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1 className="page-title">Patient: {patient.name}</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {canEdit && role !== 'patient' && (
            <button type="button" className="btn btn-secondary" onClick={() => navigate(`${basePath(role)}/patients/${id}/edit`)}>Edit</button>
          )}
          {canEdit && role === 'patient' && (
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/patient/profile/edit')}>Edit Profile</button>
          )}
          <Link to={backPath} className="btn btn-secondary">Back</Link>
        </div>
      </div>
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Age:</strong> {patient.age} | <strong>Gender:</strong> {patient.gender}</p>
        <p><strong>Contact:</strong> {patient.contact || '—'}</p>
      </div>
      <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Medical History Timeline</h2>
      <div className="card">
        <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Appointments</h3>
        {appointments.length === 0 ? <p style={{ color: '#64748b' }}>No appointments.</p> : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {appointments.map((a) => (
              <li key={a._id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #e2e8f0' }}>
                {new Date(a.date).toLocaleString()} — Dr. {a.doctorId?.name} — {a.status}
              </li>
            ))}
          </ul>
        )}
        <h3 style={{ fontSize: '1rem', marginTop: '1rem', marginBottom: '0.5rem' }}>Prescriptions</h3>
        {prescriptions.length === 0 ? <p style={{ color: '#64748b' }}>No prescriptions.</p> : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {prescriptions.map((p) => (
              <li key={p._id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #e2e8f0' }}>
                {new Date(p.createdAt).toLocaleDateString()} — Dr. {p.doctorId?.name} — {p.medicines?.length || 0} medicine(s)
                {role !== 'patient' && (
                  <Link to={role === 'doctor' ? `/doctor/prescriptions/${p._id}` : role === 'admin' ? `/admin/prescriptions/${p._id}` : role === 'receptionist' ? `/receptionist/prescriptions/${p._id}` : '#'} style={{ marginLeft: '0.5rem' }}>View</Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  )
}
