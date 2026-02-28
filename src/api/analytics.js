import { api } from './client';

export function adminDashboard() {
  return api('/analytics/admin');
}

export function doctorDashboard() {
  return api('/analytics/doctor');
}
