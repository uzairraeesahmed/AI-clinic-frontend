import { api, API_BASE } from './client';

export function listPrescriptions(params = {}) {
  const q = new URLSearchParams(params).toString();
  return api(q ? `/prescriptions?${q}` : '/prescriptions');
}

export function getPrescription(id) {
  return api(`/prescriptions/${id}`);
}

export function createPrescription(body) {
  return api('/prescriptions', { method: 'POST', body });
}

export function getPrescriptionPdfUrl(id) {
  return `${API_BASE}/prescriptions/${id}/pdf`;
}
