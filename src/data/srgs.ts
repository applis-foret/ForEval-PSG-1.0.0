import type { RegionCode } from '../types';

export interface SrgsPack {
  code: RegionCode;
  name: string;
  approved: string;
  effective?: string;
  sourceFile: string;
  standFamilies: { code: string; label: string; definition: string }[];
  principles: string[];
  rules: {
    reforestationDelayYears: number;
    requiresPreviousPlanAnalysis: boolean;
    requiresHuntingBalance: boolean;
    requiresEconomicEnvironmentalSocialIssues: boolean;
    requiresCadastralForestCorrespondence: boolean;
    clearcutRequiresArea: boolean;
    otherCutRequiresRemoval: boolean;
  };
}

const commonFamilies = [
  { code: 'FRE', label: 'Futaie régulière', definition: 'Peuplement régulier ou régularisé conduit en futaie.' },
  { code: 'PEU', label: 'Peupleraie', definition: 'Peupleraie cultivée constituée de cultivars.' },
  { code: 'FIR', label: 'Futaie irrégulière', definition: 'Futaie irrégulière, y compris futaie jardinée.' },
  { code: 'MFT', label: 'Mélange futaie-taillis', definition: 'Mélange futaie-taillis, taillis avec réserves et taillis sous futaie.' },
  { code: 'TAS', label: 'Taillis simple', definition: 'Taillis à réserves absentes ou très éparses.' },
  { code: 'ACC', label: 'Peuplement clair, pré-bois ou accru', definition: 'Couvert clair ou accru hétérogène non classable ailleurs.' },
  { code: 'TNU', label: 'Terrain à (re)boiser', definition: 'Terrain nu après coupe ou accident, ou soumis à obligation de boisement.' },
  { code: 'DIV', label: 'Divers', definition: 'Infrastructures, eau, zones humides et emprises annexes.' },
  { code: 'ZCE', label: 'Zone cynégétique ou environnementale', definition: 'Zone sans objectif principal de production ligneuse.' },
];

export const srgsPacks: Record<RegionCode, SrgsPack> = {
  CVDL: {
    code: 'CVDL',
    name: 'Centre-Val de Loire',
    approved: '04/11/2023',
    sourceFile: 'SRGS CVdL version approuvée-2.pdf',
    standFamilies: commonFamilies,
    principles: [
      'Le PSG doit être conforme au SRGS ; tout écart aux recommandations doit être argumenté.',
      'Le PSG doit décrire les peuplements, objectifs, coupes, travaux, enjeux et annexes cartographiques.',
      'La typologie des peuplements feuillus à base de chênes peut structurer le diagnostic et les itinéraires.',
      'Les annexes vertes Natura 2000 doivent être distinguées du contrôle sylvicole général.'
    ],
    rules: { reforestationDelayYears: 5, requiresPreviousPlanAnalysis: true, requiresHuntingBalance: true, requiresEconomicEnvironmentalSocialIssues: true, requiresCadastralForestCorrespondence: true, clearcutRequiresArea: true, otherCutRequiresRemoval: true }
  },
  IDF: {
    code: 'IDF',
    name: 'Île-de-France',
    approved: '04/11/2023',
    sourceFile: 'SRGS IdF version approuvée-2.pdf',
    standFamilies: commonFamilies,
    principles: [
      'Le PSG doit être conforme au SRGS ; tout écart doit être argumenté et examiné au cas par cas.',
      'La pression urbaine, l’accueil du public et les enjeux paysagers doivent pouvoir être décrits.',
      'Le programme doit préciser assiette, périodicité et quotité des coupes, ainsi que les travaux associés.',
      'Les annexes vertes Natura 2000 doivent être prises en compte séparément.'
    ],
    rules: { reforestationDelayYears: 5, requiresPreviousPlanAnalysis: true, requiresHuntingBalance: true, requiresEconomicEnvironmentalSocialIssues: true, requiresCadastralForestCorrespondence: true, clearcutRequiresArea: true, otherCutRequiresRemoval: true }
  },
  HDF: {
    code: 'HDF',
    name: 'Hauts-de-France',
    approved: '04/11/2023',
    effective: '15/04/2024',
    sourceFile: 'SRGS Hauts-de-France validé.pdf',
    standFamilies: commonFamilies,
    principles: [
      'Les règles à respecter sont distinguées des recommandations.',
      'Les itinéraires non prévus sont possibles uniquement avec justification argumentée et examen au cas par cas.',
      'Le choix d’un itinéraire sylvicole doit être compatible avec le grand type de peuplement.',
      'L’équilibre forêt-gibier peut conditionner l’agrément et la faisabilité du programme.',
      'Les cloisonnements sont vivement recommandés, généralement espacés de 15 à 25 m et larges de 4 à 5 m.'
    ],
    rules: { reforestationDelayYears: 5, requiresPreviousPlanAnalysis: true, requiresHuntingBalance: true, requiresEconomicEnvironmentalSocialIssues: true, requiresCadastralForestCorrespondence: true, clearcutRequiresArea: true, otherCutRequiresRemoval: true }
  }
};
