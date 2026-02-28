import { api } from './client';

export function listPatients() {
  return api('/patients');
}

export function getPatient(id) {
  return api(`/patients/${id}`);
}

export function getPatientHistory(id) {
  return api(`/patients/${id}/history`);
}

export function createPatient(body) {
  return api('/patients', { method: 'POST', body });
}

export function updatePatient(id, body) {
  return api(`/patients/${id}`, { method: 'PATCH', body });
}
