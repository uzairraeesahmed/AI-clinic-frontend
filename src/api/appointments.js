import { api } from './client';

export function listAppointments(params = {}) {
  const q = new URLSearchParams(params).toString();
  return api(q ? `/appointments?${q}` : '/appointments');
}

export function getAppointment(id) {
  return api(`/appointments/${id}`);
}

export function createAppointment(body) {
  return api('/appointments', { method: 'POST', body });
}

export function updateAppointment(id, body) {
  return api(`/appointments/${id}`, { method: 'PATCH', body });
}

export function cancelAppointment(id) {
  return api(`/appointments/${id}`, { method: 'DELETE' });
}
