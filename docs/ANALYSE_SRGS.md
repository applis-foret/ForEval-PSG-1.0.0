# Analyse fonctionnelle des trois SRGS

## Référentiels intégrés

- Centre-Val de Loire — version approuvée par arrêté ministériel du 4 novembre 2023.
- Île-de-France — version approuvée par arrêté ministériel du 4 novembre 2023.
- Hauts-de-France — arrêté du 4 novembre 2023, entrée en vigueur le 15 avril 2024.

## Socle commun utile au moteur ForEval

Les trois référentiels conduisent à structurer le contrôle autour des mêmes objets : identité et période du PSG, tableau cadastral et correspondance avec le parcellaire forestier, analyse du plan précédent, enjeux économiques/environnementaux/sociaux, équilibre forêt-gibier, description des grands types de peuplements, objectifs, programme de coupes et travaux, quotités, périodicités, reconstitution et cartes annexes.

Le moteur distingue :

1. les exigences de contenu du PSG ;
2. la compatibilité entre type de peuplement et traitement ;
3. les règles chiffrées d’un itinéraire ;
4. les recommandations ;
5. les autres réglementations et annexes vertes ;
6. les écarts justifiés soumis à l’appréciation du CNPF.

## Typologie multi-régionale

Le modèle de données retient les familles FRE, PEU, FIR, MFT, TAS, ACC, TNU, DIV et ZCE. Le pack Hauts-de-France explicite particulièrement cette nomenclature et ses itinéraires. Les packs Centre-Val de Loire et Île-de-France conservent la possibilité d’une typologie plus fine, notamment pour les chênaies.

## Différences structurantes

### Centre-Val de Loire

- importance de la typologie des peuplements feuillus à base de chênes ;
- forte présence d’itinéraires liés à la chênaie et aux mélanges futaie-taillis ;
- annexe verte Natura 2000 à gérer séparément.

### Île-de-France

- même socle réglementaire que Centre-Val de Loire ;
- enjeux sociaux, paysagers et de fréquentation à rendre particulièrement visibles ;
- annexe verte Natura 2000 à gérer séparément.

### Hauts-de-France

- distinction éditoriale claire entre « règles à respecter » et recommandations ;
- nomenclature explicite des grands types et itinéraires FRE, PEU, FIR, MFT et TAS ;
- place très forte de l’équilibre forêt-gibier ;
- contrôle de compatibilité type de peuplement / itinéraire ;
- règles chiffrées à encoder itinéraire par itinéraire dans une version ultérieure du pack expert.

## Périmètre du moteur V1

Le moteur livré effectue un pré-contrôle transversal : données obligatoires, surfaces, rattachement des unités, objectifs, traitement, diamètre d’exploitabilité, quotité des coupes, période du programme et reconstitution dans les cinq ans après une coupe définitive.

Il ne prétend pas reproduire exhaustivement chaque tableau chiffré de chaque itinéraire. Ces seuils doivent être ajoutés dans des packs de règles validés, car une mauvaise transcription créerait un faux sentiment de conformité.
