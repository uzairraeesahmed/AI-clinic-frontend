import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { listPatients } from '../api/patients'
import { useAuth } from '../context/AuthContext'

const basePath = (role) => {
  if (role === 'admin') return '/admin'
  if (role === 'doctor') return '/doctor'
  return '/receptionist'
}

export default function PatientsList() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const role = user?.role
  const canAdd = role === 'admin' || role === 'receptionist'

  useEffect(() => {
    listPatients()
      .then((res) => setList(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1 className="page-title">Patients</h1>
        {canAdd && (
          <Link to={`${basePath(role)}/patients/new`} className="btn btn-primary">Add Patient</Link>
        )}
      </div>
      {loading && <p>Loading…</p>}
      {error && <p className="error-msg">{error}</p>}
      {!loading && !error && (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Contact</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>{p.gender}</td>
                  <td>{p.contact || '—'}</td>
                  <td>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate(`${basePath(role)}/patients/${p._id}`)}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <p style={{ padding: '1rem', color: '#64748b' }}>No patients yet.</p>}
        </div>
      )}
    </Layout>
  )
}
