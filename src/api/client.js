// Always include /api so requests hit backend's /api/* routes (fixes 404 when VITE_API_URL is backend origin)
function getApiBase() {
  const raw = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : '';
  return raw ? (raw.endsWith('/api') ? raw : `${raw}/api`) : '/api';
}
export const API_BASE = getApiBase();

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
