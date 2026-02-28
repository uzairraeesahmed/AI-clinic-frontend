import { api } from './client';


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
  const base = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : '';
  return base ? `${base}/api/prescriptions/${id}/pdf` : `/api/prescriptions/${id}/pdf`;
}
