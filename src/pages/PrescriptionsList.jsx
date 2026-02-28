import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { listPrescriptions } from '../api/prescriptions'
import { useAuth } from '../context/AuthContext'

const basePath = (role) => (role === 'doctor' ? '/doctor' : '/admin')

export default function PrescriptionsList() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const role = user?.role

  useEffect(() => {
    listPrescriptions()
      .then((res) => setList(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1 className="page-title">Prescriptions</h1>
        {role === 'doctor' && (
          <Link to="/doctor/prescriptions/new" className="btn btn-primary">New Prescription</Link>
        )}
      </div>
      {loading && <p>Loading…</p>}
      {error && <p className="error-msg">{error}</p>}
      {!loading && !error && (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p._id}>
                  <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                  <td>{p.patientId?.name}</td>
                  <td>{p.doctorId?.name}</td>
                  <td>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate(role === 'patient' ? `/patient/prescriptions/${p._id}` : `${basePath(role)}/prescriptions/${p._id}`)}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <p style={{ padding: '1rem', color: '#64748b' }}>No prescriptions.</p>}
        </div>
      )}
    </Layout>
  )
}
