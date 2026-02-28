const API_BASE = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : '/api';

/**
 * Upload a file (avatar or document). Returns { url }.
 * @param {File} file
 * @param {{ type?: 'avatar' | 'document' }} options
 */
export async function uploadFile(file, options = {}) {
  const formData = new FormData();
  formData.append('file', file);
  if (options.type) formData.append('type', options.type);
  const res = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: formData,
    credentials: 'include',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Upload failed');
  return data;
}

export async function updateMyProfile(body) {
  const { api } = await import('./client');
  return api('/users/me', { method: 'PATCH', body });
}
