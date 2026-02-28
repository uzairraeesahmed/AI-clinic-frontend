import { api } from './client';

export function symptomChecker(body) {
  return api('/ai/symptom-checker', { method: 'POST', body });
}

export function prescriptionExplanation(body) {
  return api('/ai/prescription-explanation', { method: 'POST', body });
}
