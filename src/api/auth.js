const base = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : '/api';
const API_BASE = base + '/auth';

const opts = (method, body) => ({
  method,
  headers: body ? { 'Content-Type': 'application/json' } : undefined,
  body: body ? JSON.stringify(body) : undefined,
  credentials: 'include',
});

export async function signup({ email, password, name, role }) {
  const res = await fetch(`${API_BASE}/signup`, opts('POST', { email, password, name: name || '', role: role || 'patient' }));
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Signup failed');
  return data;
}

export async function login({ email, password }) {
  const res = await fetch(`${API_BASE}/login`, opts('POST', { email, password }));
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Login failed');
  return data;
}

export async function getMe() {
  const res = await fetch(`${API_BASE}/me`, opts('GET'));
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Not authenticated');
  return data;
}

export async function logout() {
  await fetch(`${API_BASE}/logout`, opts('POST'));
}
