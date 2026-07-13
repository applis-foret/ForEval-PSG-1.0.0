# ForEval PSG — V1

Application web progressive personnelle pour préparer un Plan Simple de Gestion forestière, fonctionner hors connexion, structurer les peuplements et interventions, puis effectuer un pré-contrôle SRGS.

## Fonctionnalités

- création et sauvegarde locale de dossiers ;
- import/export JSON ;
- informations générales et analyse du PSG précédent ;
- parcelles cadastrales et unités de gestion ;
- surfaces cadastrales, cartographiques et de gestion ;
- contexte économique, environnemental, social et équilibre forêt-gibier ;
- types de peuplements FRE, PEU, FIR, MFT, TAS, ACC, TNU, DIV et ZCE ;
- objectifs, traitements, rotations, prélèvements et diamètres d’exploitabilité ;
- programme annuel des coupes et travaux ;
- packs SRGS Centre-Val de Loire, Île-de-France et Hauts-de-France ;
- pré-contrôle automatique ;
- impression PDF, export CSV du programme et sauvegarde complète ;
- PWA installable avec cache hors connexion.

## Installation

```bash
npm install
npm run dev
```

## Construction

```bash
npm run build
```

Le dossier `dist/` peut être publié sur GitHub Pages, Netlify, Vercel ou un hébergement statique.

## GitHub Pages

1. Créer un dépôt GitHub.
2. Déposer tous les fichiers de ce dossier à la racine.
3. Lancer `npm install` puis `npm run build` en CI.
4. Publier le dossier `dist`.

Le fichier `vite.config.ts` utilise `base: './'`, ce qui facilite un déploiement dans un sous-répertoire GitHub Pages.

## Avertissement réglementaire

Le contrôle SRGS de cette V1 est un outil d’aide et de pré-audit. Il ne remplace pas :

- la lecture intégrale du SRGS applicable ;
- les annexes vertes ;
- les autres réglementations ;
- la validation professionnelle du rédacteur ;
- l’appréciation et la décision du CNPF.

Le détail de l’analyse des trois référentiels se trouve dans `docs/ANALYSE_SRGS.md`.
