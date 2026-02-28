import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { listAppointments } from '../api/appointments'
import { cancelAppointment } from '../api/appointments'
import { useAuth } from '../context/AuthContext'

const basePath = (role) => (role === 'admin' ? '/admin' : role === 'doctor' ? '/doctor' : '/receptionist')

export default function AppointmentsList() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const role = user?.role
  const canAdd = role === 'admin' || role === 'receptionist' || role === 'doctor'
  const canCancel = role === 'admin' || role === 'receptionist' || role === 'doctor'

  const load = () => {
    listAppointments()
      .then((res) => setList(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleCancel = (id) => {
    if (!window.confirm('Cancel this appointment?')) return
    cancelAppointment(id).then(load).catch((err) => setError(err.message))
  }

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1 className="page-title">Appointments</h1>
        {canAdd && (
          <Link to={`${basePath(role)}/appointments/new`} className="btn btn-primary">Book Appointment</Link>
        )}
      </div>
      {loading && <p>Loading…</p>}
      {error && <p className="error-msg">{error}</p>}
      {!loading && !error && (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {list.map((a) => (
                <tr key={a._id}>
                  <td>{new Date(a.date).toLocaleString()}</td>
                  <td>{a.patientId?.name}</td>
                  <td>{a.doctorId?.name}</td>
                  <td>{a.status}</td>
                  <td>
                    {canCancel && a.status === 'scheduled' && (
                      <button type="button" className="btn btn-danger" style={{ marginRight: '0.5rem' }} onClick={() => handleCancel(a._id)}>Cancel</button>
                    )}
                    <button type="button" className="btn btn-secondary" onClick={() => navigate(`${basePath(role)}/appointments/${a._id}`)}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <p style={{ padding: '1rem', color: '#64748b' }}>No appointments.</p>}
        </div>
      )}
    </Layout>
  )
}
