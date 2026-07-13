import type { Project } from '../types';
const KEY = 'foreval-psg-projects-v1';

export function loadProjects(): Project[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') as Project[]; } catch { return []; }
}
export function saveProjects(projects: Project[]) { localStorage.setItem(KEY, JSON.stringify(projects)); }
export function exportProject(project: Project) {
  const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `${slug(project.name)}.foreval-psg.json`; a.click(); URL.revokeObjectURL(url);
}
export async function importProject(file: File): Promise<Project> {
  const text = await file.text();
  const data = JSON.parse(text) as Project;
  if (!data.id || !data.name || !Array.isArray(data.units)) throw new Error('Fichier ForEval PSG invalide.');
  return { ...data, id: crypto.randomUUID(), updatedAt: new Date().toISOString() };
}
export function slug(s: string) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
