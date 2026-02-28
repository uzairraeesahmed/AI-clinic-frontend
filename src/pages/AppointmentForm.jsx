import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import { createAppointment, updateAppointment, getAppointment } from '../api/appointments'
import { listPatients } from '../api/patients'
import { listDoctors } from '../api/users'
import { useAuth } from '../context/AuthContext'

const basePath = (role) => (role === 'admin' ? '/admin' : role === 'doctor' ? '/doctor' : '/receptionist')

export default function AppointmentForm() {
  const { id } = useParams()
  const isEdit = !!id
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(isEdit)
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [error, setError] = useState('')
  const [form, setForm] = useState({ patientId: '', doctorId: user?.role === 'doctor' ? user?.id : '', date: '', notes: '' })

  useEffect(() => {
    listPatients().then((r) => setPatients(r.data || [])).catch(() => {})
    listDoctors().then((r) => setDoctors(r.data || [])).catch(() => {})
  }, [])

  useEffect(() => {
    if (isEdit && id) {
      getAppointment(id)
        .then((res) => {
          const a = res.data
          setForm({
            patientId: a.patientId?._id || a.patientId,
            doctorId: a.doctorId?._id || a.doctorId,
            date: a.date ? new Date(a.date).toISOString().slice(0, 16) : '',
            notes: a.notes || '',
          })
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false))
    } else if (user?.role === 'doctor') {
      setForm((f) => ({ ...f, doctorId: user.id }))
    }
  }, [id, isEdit, user?.role, user?.id])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const payload = { patientId: form.patientId, doctorId: form.doctorId, date: new Date(form.date).toISOString(), notes: form.notes }
    if (isEdit) {
      updateAppointment(id, payload)
        .then(() => navigate(`${basePath(user?.role)}/appointments`))
        .catch((err) => setError(err.message))
    } else {
      createAppointment(payload)
        .then(() => navigate(`${basePath(user?.role)}/appointments`))
        .catch((err) => setError(err.message))
    }
  }

  return (
    <Layout>
      <h1 className="page-title">{isEdit ? 'Edit Appointment' : 'Book Appointment'}</h1>
      {loading && <p>Loading…</p>}
      {!loading && (
        <div className="card" style={{ maxWidth: 480 }}>
          <form onSubmit={handleSubmit}>
            {error && <p className="error-msg">{error}</p>}
            <div className="form-group">
              <label>Patient *</label>
              <select value={form.patientId} onChange={(e) => setForm((f) => ({ ...f, patientId: e.target.value }))} required disabled={isEdit}>
                <option value="">Select patient</option>
                {patients.map((p) => (
                  <option key={p._id} value={p._id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Doctor *</label>
              <select value={form.doctorId} onChange={(e) => setForm((f) => ({ ...f, doctorId: e.target.value }))} required disabled={user?.role === 'doctor'}>
                <option value="">Select doctor</option>
                {doctors.map((d) => (
                  <option key={d._id} value={d._id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Date & Time *</label>
              <input type="datetime-local" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} required />
            </div>
            <div className="form-group">
              <label>Notes</label>
              <textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} rows={2} />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-primary">{isEdit ? 'Save' : 'Book'}</button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </Layout>
  )
}
