const API_BASE = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : '/api';

export async function api(endpoint, options = {}) {
  const { method = 'GET', body, headers = {} } = options;
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers: body && typeof body === 'object' && !(body instanceof FormData) ? { 'Content-Type': 'application/json', ...headers } : headers,
    body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
    credentials: 'include',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || res.statusText || 'Request failed');
  return data;
}
