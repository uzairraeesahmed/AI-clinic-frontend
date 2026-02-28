import { useEffect, useState } from 'react'
import Layout from '../../components/Layout'
import { listUsers, createUser, updateUserSubscription } from '../../api/users'

export default function AdminUsers() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'patient' })
  const [adding, setAdding] = useState(false)

  const load = () => {
    listUsers()
      .then((res) => setList(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const setPlan = (userId, subscriptionPlan) => {
    updateUserSubscription(userId, subscriptionPlan)
      .then(load)
      .catch((err) => setError(err.message))
  }

  const handleAddUser = (e) => {
    e.preventDefault()
    setError('')
    setAdding(true)
    createUser(newUser)
      .then(() => {
        setNewUser({ name: '', email: '', password: '', role: 'patient' })
        setShowAddForm(false)
        load()
      })
      .catch((err) => setError(err.message))
      .finally(() => setAdding(false))
  }

  return (
    <Layout>
      <h1 className="page-title">Users & Subscription Plans</h1>
      <div style={{ marginBottom: '1rem' }}>
        <button type="button" className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : 'Add user'}
        </button>
      </div>
      {showAddForm && (
        <div className="card" style={{ maxWidth: 420, marginBottom: '1.5rem' }}>
          <h3 style={{ marginBottom: '0.75rem' }}>Create new user</h3>
          <form onSubmit={handleAddUser}>
            <div className="form-group">
              <label>Name</label>
              <input value={newUser.name} onChange={(e) => setNewUser((u) => ({ ...u, name: e.target.value }))} placeholder="Full name" />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" value={newUser.email} onChange={(e) => setNewUser((u) => ({ ...u, email: e.target.value }))} placeholder="email@example.com" required />
            </div>
            <div className="form-group">
              <label>Password *</label>
              <input type="password" value={newUser.password} onChange={(e) => setNewUser((u) => ({ ...u, password: e.target.value }))} placeholder="Min 6 characters" required minLength={6} />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select value={newUser.role} onChange={(e) => setNewUser((u) => ({ ...u, role: e.target.value }))}>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="receptionist">Receptionist</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" disabled={adding}>{adding ? 'Creating…' : 'Create user'}</button>
          </form>
        </div>
      )}
      {loading && <p>Loading…</p>}
      {error && <p className="error-msg">{error}</p>}
      {!loading && !error && (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Plan</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {list.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>{u.subscriptionPlan || 'free'}</td>
                  <td>
                    <button type="button" className="btn btn-secondary" style={{ marginRight: '0.5rem' }} onClick={() => setPlan(u._id, 'free')}>Free</button>
                    <button type="button" className="btn btn-primary" onClick={() => setPlan(u._id, 'pro')}>Pro</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  )
}
