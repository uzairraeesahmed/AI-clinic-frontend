import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import { createPatient, updatePatient, getPatient } from '../api/patients'
import { useAuth } from '../context/AuthContext'

const basePath = (role) => (role === 'admin' ? '/admin' : role === 'doctor' ? '/doctor' : '/receptionist')

export default function PatientForm() {
  const { id } = useParams()
  const isEdit = !!id
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(isEdit)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', age: '', gender: 'male', contact: '', email: '', createLogin: false })

  useEffect(() => {
    if (isEdit && id) {
      getPatient(id).then((res) => {
        const p = res.data
        setForm({ name: p.name, age: p.age, gender: p.gender, contact: p.contact || '' })
      }).catch((err) => setError(err.message)).finally(() => setLoading(false))
    }
  }, [id, isEdit])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (isEdit) {
      updatePatient(id, { name: form.name, age: form.age, gender: form.gender, contact: form.contact })
        .then(() => navigate(`${basePath(user?.role)}/patients`))
        .catch((err) => setError(err.message))
    } else {
      createPatient({
        name: form.name,
        age: Number(form.age),
        gender: form.gender,
        contact: form.contact,
        email: form.createLogin ? form.email : undefined,
        createLogin: form.createLogin,
      })
        .then(() => navigate(`${basePath(user?.role)}/patients`))
        .catch((err) => setError(err.message))
    }
  }

  const isFree = user?.subscriptionPlan === 'free' && user?.role !== 'admin'

  return (
    <Layout>
      <h1 className="page-title">{isEdit ? 'Edit Patient' : 'Add Patient'}</h1>
      {!isEdit && isFree && (
        <p style={{ color: '#64748b', marginBottom: '1rem' }}>Free plan: up to 5 patients. Upgrade to Pro for unlimited.</p>
      )}
      {loading && <p>Loading…</p>}
      {!loading && (
        <div className="card" style={{ maxWidth: 480 }}>
          <form onSubmit={handleSubmit}>
            {error && <p className="error-msg">{error}</p>}
            <div className="form-group">
              <label>Name *</label>
              <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
            </div>
            <div className="form-group">
              <label>Age *</label>
              <input type="number" min="1" value={form.age} onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))} required />
            </div>
            <div className="form-group">
              <label>Gender *</label>
              <select value={form.gender} onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value }))}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Contact</label>
              <input value={form.contact} onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))} />
            </div>
            {!isEdit && (
              <>
                <div className="form-group">
                  <label><input type="checkbox" checked={form.createLogin} onChange={(e) => setForm((f) => ({ ...f, createLogin: e.target.checked }))} /> Create login for patient</label>
                </div>
                {form.createLogin && (
                  <div className="form-group">
                    <label>Email (for login)</label>
                    <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                  </div>
                )}
              </>
            )}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-primary">{isEdit ? 'Save' : 'Create'}</button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </Layout>
  )
}
