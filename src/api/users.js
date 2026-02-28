import { api } from './client';

export function createUser(body) {
  return api('/users', { method: 'POST', body });
}

export function listUsers(params = {}) {
  const q = new URLSearchParams(params).toString();
  return api(q ? `/users?${q}` : '/users');
}

export function listDoctors() {
  return api('/users/doctors');
}

export function updateUserSubscription(userId, subscriptionPlan) {
  return api(`/users/${userId}/subscription`, { method: 'PATCH', body: { subscriptionPlan } });
}
