import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import { getPrescription } from '../api/prescriptions'
import { getPrescriptionPdfUrl } from '../api/prescriptions'
import { useAuth } from '../context/AuthContext'

export default function PrescriptionDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const role = user?.role
  const backPath = role === 'patient' ? '/patient/prescriptions' : role === 'doctor' ? '/doctor/prescriptions' : role === 'admin' ? '/admin/patients' : '/receptionist/patients'

  useEffect(() => {
    getPrescription(id)
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const downloadPdf = () => {
    fetch(getPrescriptionPdfUrl(id), { credentials: 'include' })
      .then((res) => res.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `prescription-${id}.pdf`
        a.click()
        URL.revokeObjectURL(url)
      })
      .catch(() => {})
  }

  if (!data) {
    return (
      <Layout>
        {loading && <p>Loading…</p>}
        {error && <p className="error-msg">{error}</p>}
      </Layout>
    )
  }

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1 className="page-title">Prescription</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="button" className="btn btn-primary" onClick={downloadPdf}>Download PDF</button>
          <Link to={backPath} className="btn btn-secondary">Back</Link>
        </div>
      </div>
      <div className="card">
        <p><strong>Patient:</strong> {data.patientId?.name} | <strong>Doctor:</strong> {data.doctorId?.name}</p>
        <p><strong>Date:</strong> {new Date(data.createdAt).toLocaleDateString()}</p>
        {data.diagnosis && <p><strong>Diagnosis:</strong> {data.diagnosis}</p>}
        <h3 style={{ marginTop: '1rem' }}>Medicines</h3>
        <ul>
          {data.medicines?.map((m, i) => (
            <li key={i}>{m.name} — {m.dosage} {m.frequency} {m.duration} {m.notes && `(${m.notes})`}</li>
          ))}
        </ul>
        {data.instructions && <p><strong>Instructions:</strong> {data.instructions}</p>}
        {data.aiExplanation && (
          <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#f0fdfa', borderRadius: 8 }}>
            <strong>AI Explanation:</strong> {data.aiExplanation}
          </div>
        )}
      </div>
    </Layout>
  )
}
