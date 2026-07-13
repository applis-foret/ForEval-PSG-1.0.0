export type RegionCode = 'IDF' | 'CVDL' | 'HDF';
export type Status = 'brouillon' | 'terrain' | 'analyse' | 'programmation' | 'controle' | 'pret' | 'transmis' | 'agree';

export interface Parcel {
  id: string;
  commune: string;
  section: string;
  number: string;
  cadastralAreaHa: number;
}

export interface Unit {
  id: string;
  code: string;
  name: string;
  cadastralAreaHa: number;
  mapAreaHa: number;
  managementAreaHa: number;
  standType: string;
  objectiveId?: string;
  notes: string;
  validated: boolean;
}

export interface StandType {
  id: string;
  code: string;
  label: string;
  family: 'FRE' | 'PEU' | 'FIR' | 'MFT' | 'TAS' | 'ACC' | 'TNU' | 'DIV' | 'ZCE';
  species: string;
  structure: string;
  basalArea?: number;
  pb?: number;
  bm?: number;
  gb?: number;
  tgb?: number;
  regeneration: string;
  health: string;
  description: string;
}

export interface Objective {
  id: string;
  label: string;
  treatment: string;
  targetSpecies: string;
  rotationYears?: number;
  maxRemovalPercent?: number;
  targetBasalArea?: number;
  exploitableDiameterCm?: number;
  renewalMethod: string;
  notes: string;
}

export interface Intervention {
  id: string;
  unitId: string;
  year: number;
  kind: 'coupe' | 'travaux' | 'infrastructure' | 'autre';
  subtype: string;
  areaHa: number;
  removalPercent?: number;
  volumeM3?: number;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  owner: string;
  applicant: string;
  municipality: string;
  department: string;
  region: RegionCode;
  startYear: number;
  durationYears: number;
  status: Status;
  previousPlanAnalysis: string;
  economicIssues: string;
  environmentalIssues: string;
  socialIssues: string;
  huntingSpecies: string;
  huntingOpenAreaHa: number;
  huntingDamage: string;
  parcels: Parcel[];
  units: Unit[];
  standTypes: StandType[];
  objectives: Objective[];
  interventions: Intervention[];
  createdAt: string;
  updatedAt: string;
}

export interface RuleResult {
  id: string;
  severity: 'error' | 'warning' | 'info' | 'ok';
  title: string;
  message: string;
  source?: string;
  page?: number;
}
