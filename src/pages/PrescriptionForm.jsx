import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { createPrescription } from '../api/prescriptions'
import { listPatients } from '../api/patients'
import { prescriptionExplanation } from '../api/ai'

export default function PrescriptionForm() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const isPro = user?.subscriptionPlan === 'pro' || user?.role === 'admin'
  const [patients, setPatients] = useState([])
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    patientId: '',
    diagnosis: '',
    instructions: '',
    medicines: [{ name: '', dosage: '', frequency: '', duration: '', notes: '' }],
  })
  const [aiExplanation, setAiExplanation] = useState('')
  const [aiModel, setAiModel] = useState('')
  const [loadingAi, setLoadingAi] = useState(false)

  useEffect(() => {
    listPatients().then((r) => setPatients(r.data || [])).catch(() => {})
  }, [])

  const addMedicine = () => {
    setForm((f) => ({ ...f, medicines: [...f.medicines, { name: '', dosage: '', frequency: '', duration: '', notes: '' }] }))
  }

  const updateMedicine = (index, field, value) => {
    setForm((f) => ({
      ...f,
      medicines: f.medicines.map((m, i) => (i === index ? { ...m, [field]: value } : m)),
    }))
  }

  const removeMedicine = (index) => {
    if (form.medicines.length <= 1) return
    setForm((f) => ({ ...f, medicines: f.medicines.filter((_, i) => i !== index) }))
  }

  const fetchAiExplanation = () => {
    const valid = form.medicines.filter((m) => m.name.trim())
    if (valid.length === 0) return
    setLoadingAi(true)
    prescriptionExplanation({ medicines: valid, instructions: form.instructions })
      .then((res) => {
        const payload = res.data ?? res
        setAiExplanation(payload?.explanation || '')
        setAiModel(payload?.model || '')
      })
      .catch(() => setAiExplanation('AI explanation unavailable.'))
      .finally(() => setLoadingAi(false))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const medicines = form.medicines.filter((m) => m.name.trim()).map((m) => ({
      name: m.name,
      dosage: m.dosage || '',
      frequency: m.frequency || '',
      duration: m.duration || '',
      notes: m.notes || '',
    }))
    if (!form.patientId || medicines.length === 0) {
      setError('Select patient and add at least one medicine.')
      return
    }
    createPrescription({
      patientId: form.patientId,
      medicines,
      instructions: form.instructions,
      diagnosis: form.diagnosis,
      aiExplanation: aiExplanation || undefined,
    })
      .then(() => navigate('/doctor/prescriptions'))
      .catch((err) => setError(err.message))
  }

  return (
    <Layout>
      <h1 className="page-title">New Prescription</h1>
      <div className="card" style={{ maxWidth: 640 }}>
        <form onSubmit={handleSubmit}>
          {error && <p className="error-msg">{error}</p>}
          <div className="form-group">
            <label>Patient *</label>
            <select value={form.patientId} onChange={(e) => setForm((f) => ({ ...f, patientId: e.target.value }))} required>
              <option value="">Select patient</option>
              {patients.map((p) => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Diagnosis</label>
            <input value={form.diagnosis} onChange={(e) => setForm((f) => ({ ...f, diagnosis: e.target.value }))} />
          </div>
          <h3 style={{ marginBottom: '0.5rem' }}>Medicines</h3>
          {form.medicines.map((m, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: '0.5rem', alignItems: 'end', marginBottom: '0.5rem' }}>
              <input placeholder="Medicine" value={m.name} onChange={(e) => updateMedicine(i, 'name', e.target.value)} />
              <input placeholder="Dosage" value={m.dosage} onChange={(e) => updateMedicine(i, 'dosage', e.target.value)} />
              <input placeholder="Frequency" value={m.frequency} onChange={(e) => updateMedicine(i, 'frequency', e.target.value)} />
              <input placeholder="Duration" value={m.duration} onChange={(e) => updateMedicine(i, 'duration', e.target.value)} />
              <button type="button" className="btn btn-secondary" onClick={() => removeMedicine(i)}>Remove</button>
            </div>
          ))}
          <button type="button" className="btn btn-secondary" onClick={addMedicine} style={{ marginBottom: '1rem' }}>Add Medicine</button>
          <div className="form-group">
            <label>Instructions</label>
            <textarea value={form.instructions} onChange={(e) => setForm((f) => ({ ...f, instructions: e.target.value }))} rows={2} />
          </div>
          <div className="form-group">
            {!isPro && <p style={{ fontSize: '0.9rem', color: '#92400e', marginBottom: '0.5rem' }}>AI explanation is a Pro feature. Contact your admin to upgrade.</p>}
            <button type="button" className="btn btn-secondary" onClick={fetchAiExplanation} disabled={loadingAi || !isPro}>
              {loadingAi ? 'Generating…' : 'Generate AI explanation'}
            </button>
            {aiExplanation && (
              <div style={{ marginTop: '0.5rem' }}>
                {aiModel && <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.25rem' }}>Generated by: <strong>{aiModel}</strong></p>}
                <p style={{ padding: '0.5rem', background: '#f0fdfa', borderRadius: 6 }}>{aiExplanation}</p>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary">Save Prescription</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
