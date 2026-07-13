import { AlertTriangle, CheckCircle2, Trees } from 'lucide-react';
import type { Project } from '../types';
import { checkProject } from '../lib/rules';
export function Dashboard({p}:{p:Project}) {
  const checks=checkProject(p); const errors=checks.filter(x=>x.severity==='error').length; const warnings=checks.filter(x=>x.severity==='warning').length;
  const area=p.units.reduce((s,u)=>s+Number(u.managementAreaHa||0),0);
  return <div className="grid3"><div className="metric"><Trees/><span>Surface de gestion</span><strong>{area.toFixed(2)} ha</strong></div><div className="metric"><AlertTriangle/><span>Points bloquants</span><strong>{errors}</strong></div><div className="metric"><CheckCircle2/><span>Avertissements</span><strong>{warnings}</strong></div><div className="panel span3"><h2>Avancement</h2><div className="progress-list">{[['Foncier',p.parcels.length>0],['Unités',p.units.length>0],['Peuplements',p.standTypes.length>0],['Objectifs',p.objectives.length>0],['Programme',p.interventions.length>0]].map(([l,v])=><div key={String(l)}><span>{l}</span><b className={v?'done':''}>{v?'Complet':'À faire'}</b></div>)}</div></div></div>
}
