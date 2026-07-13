import { srgsPacks } from '../data/srgs';
import type { Project, RuleResult } from '../types';

export function checkProject(p: Project): RuleResult[] {
  const out: RuleResult[] = [];
  const pack = srgsPacks[p.region];
  const push = (r: RuleResult) => out.push(r);
  if (!p.owner.trim()) push(err('identity.owner', 'Propriétaire manquant', 'Le propriétaire ou son représentant doit être identifié.'));
  if (!p.municipality.trim() || !p.department.trim()) push(err('identity.location', 'Localisation incomplète', 'La commune et le département doivent être renseignés.'));
  if (p.durationYears < 10 || p.durationYears > 20) push(warn('identity.duration', 'Durée à vérifier', 'La durée saisie sort de la plage usuelle de 10 à 20 ans.'));
  if (!p.parcels.length) push(err('land.parcels', 'Aucune parcelle cadastrale', 'Le tableau cadastral et sa correspondance forestière sont nécessaires.'));
  if (!p.units.length) push(err('land.units', 'Aucune unité de gestion', 'Le PSG doit comporter un parcellaire ou des unités de gestion.'));
  const management = p.units.reduce((s, u) => s + (Number(u.managementAreaHa) || 0), 0);
  const cadastral = p.parcels.reduce((s, x) => s + (Number(x.cadastralAreaHa) || 0), 0);
  if (management && cadastral && Math.abs(management - cadastral) / cadastral > 0.02) push(warn('area.delta', 'Écart de surfaces', `La surface de gestion (${management.toFixed(2)} ha) diffère de la surface cadastrale (${cadastral.toFixed(2)} ha) de plus de 2 %. Une justification est nécessaire.`));
  p.units.forEach(u => {
    if (!u.standType) push(err(`unit.${u.id}.stand`, `Unité ${u.code} sans type`, 'Chaque unité doit être rattachée à un type de peuplement.'));
    if (!u.objectiveId) push(err(`unit.${u.id}.objective`, `Unité ${u.code} sans objectif`, 'Chaque unité doit être rattachée à un objectif ou à une dérogation explicite.'));
    if (u.managementAreaHa <= 0) push(err(`unit.${u.id}.area`, `Surface invalide pour ${u.code}`, 'La surface de gestion doit être supérieure à zéro.'));
  });
  if (!p.previousPlanAnalysis.trim()) push(warn('context.previous', 'Analyse du PSG précédent absente', 'En renouvellement, une brève analyse du programme précédent doit être fournie.'));
  if (!p.economicIssues.trim() || !p.environmentalIssues.trim() || !p.socialIssues.trim()) push(warn('context.issues', 'Analyse des enjeux incomplète', 'Les enjeux économiques, environnementaux et sociaux doivent être brièvement analysés.'));
  if (!p.huntingSpecies.trim()) push(warn('hunting.species', 'Équilibre forêt-gibier à compléter', 'Identifier les espèces soumises au plan de chasse et décrire les dégâts ou l’évolution souhaitée.'));
  p.interventions.forEach(i => {
    const unit = p.units.find(u => u.id === i.unitId);
    if (!unit) push(err(`intervention.${i.id}.unit`, 'Intervention orpheline', 'Une intervention est rattachée à une unité inexistante.'));
    if (i.kind === 'coupe' && /rase|définitive/i.test(i.subtype) && i.areaHa <= 0) push(err(`intervention.${i.id}.area`, 'Surface de coupe rase manquante', 'La quotité d’une coupe rase doit être exprimée en surface.'));
    if (i.kind === 'coupe' && !/rase|définitive/i.test(i.subtype) && !i.removalPercent && !i.volumeM3) push(warn(`intervention.${i.id}.quota`, 'Quotité de coupe manquante', 'Préciser un taux de prélèvement ou un volume pour les coupes non rases.'));
    if (i.year < p.startYear || i.year > p.startYear + p.durationYears) push(warn(`intervention.${i.id}.year`, 'Intervention hors période', 'L’année de l’intervention est hors de la période du PSG.'));
    if (i.kind === 'coupe' && /rase|définitive/i.test(i.subtype)) {
      const renewal = p.interventions.find(w => w.unitId === i.unitId && w.kind === 'travaux' && /rebois|plant|régén/i.test(w.subtype + ' ' + w.description) && w.year >= i.year && w.year <= i.year + pack.rules.reforestationDelayYears);
      if (!renewal) push(err(`intervention.${i.id}.renewal`, 'Reconstitution non programmée', `Une reconstitution doit être prévue dans les ${pack.rules.reforestationDelayYears} ans suivant le début de la coupe définitive.`));
    }
  });
  p.objectives.forEach(o => {
    if (!o.treatment.trim()) push(err(`objective.${o.id}.treatment`, `Traitement manquant : ${o.label}`, 'Le traitement ou itinéraire sylvicole doit être précisé.'));
    if (!o.exploitableDiameterCm) push(warn(`objective.${o.id}.diameter`, `Diamètre d’exploitabilité à préciser : ${o.label}`, 'Le SRGS attend la précision des critères d’exploitabilité des essences objectif.'));
  });
  if (!out.some(x => x.severity === 'error')) push({ id: 'summary.ok', severity: 'ok', title: 'Contrôles bloquants satisfaits', message: `Aucune erreur bloquante détectée pour le pack ${pack.name}. Une relecture professionnelle reste indispensable.` });
  return out;
}
const err = (id:string,title:string,message:string):RuleResult => ({id,severity:'error',title,message});
const warn = (id:string,title:string,message:string):RuleResult => ({id,severity:'warning',title,message});
