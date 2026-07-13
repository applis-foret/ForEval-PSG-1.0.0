import type { Project } from '../types';
export function newProject(): Project {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(), name: 'Nouveau PSG', owner: '', applicant: '', municipality: '', department: '', region: 'CVDL', startYear: new Date().getFullYear(), durationYears: 15, status: 'brouillon',
    previousPlanAnalysis: '', economicIssues: '', environmentalIssues: '', socialIssues: '', huntingSpecies: '', huntingOpenAreaHa: 0, huntingDamage: '',
    parcels: [], units: [], standTypes: [], objectives: [], interventions: [], createdAt: now, updatedAt: now
  };
}
