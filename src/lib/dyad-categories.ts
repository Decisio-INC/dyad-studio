import { DyadCategoryMeta, DyadCategoryName } from '@/types/dyad';

export const DYAD_CATEGORIES: readonly DyadCategoryMeta[] = [
  {
    name: 'Rencontres, Séduction & Marché Amoureux',
    shortLabel: 'Rencontres',
    order: 1,
    baselineCount: 39,
    scope:
      "Rencontres initiales, séduction, signaux d'intérêt, sélection et marché des rencontres.",
    b2cHook: 'Arrêtez de deviner si l’intérêt est réel. Lisez le signal avant d’investir.',
    accent: '#9A5B3E',
    accentLight: '#D09B7F',
    accentBorder: 'rgba(154, 91, 62, 0.35)',
    accentSoft: 'rgba(154, 91, 62, 0.10)',
  },
  {
    name: 'Couple, Stabilité & Engagement',
    shortLabel: 'Couple',
    order: 2,
    baselineCount: 37,
    scope:
      'Construction durable, compatibilité, projection long terme, viabilité et vie de couple.',
    b2cHook: 'Testez la solidité réelle de votre duo avant que l’usure ne s’installe.',
    accent: '#2D6A62',
    accentLight: '#76B7AD',
    accentBorder: 'rgba(45, 106, 98, 0.35)',
    accentSoft: 'rgba(45, 106, 98, 0.10)',
  },
  {
    name: 'Théories, Valeur & Sociologie H/F',
    shortLabel: 'Théories H/F',
    order: 3,
    baselineCount: 29,
    scope:
      'Grilles comportementales, sociologiques, anthropologiques ou décisionnelles H/F.',
    b2cHook: 'Comprenez les règles invisibles qui structurent les choix humains.',
    accent: '#56529A',
    accentLight: '#9FA0D6',
    accentBorder: 'rgba(86, 82, 154, 0.35)',
    accentSoft: 'rgba(86, 82, 154, 0.10)',
  },
  {
    name: 'Attachement & Cycles Émotionnels',
    shortLabel: 'Attachement',
    order: 4,
    baselineCount: 23,
    scope:
      "Styles d'attachement, boucles poursuite-retrait, limérence et régulation émotionnelle.",
    b2cHook: 'Repérez vos boucles anxieuses ou évitantes et coupez le pilote automatique.',
    accent: '#325B84',
    accentLight: '#7EAAD6',
    accentBorder: 'rgba(50, 91, 132, 0.35)',
    accentSoft: 'rgba(50, 91, 132, 0.10)',
  },
  {
    name: 'Rupture & Reconstruction',
    shortLabel: 'Rupture',
    order: 5,
    baselineCount: 19,
    scope:
      'Séparation, deuil amoureux, détachement post-rupture et autonomie affective.',
    b2cHook: 'Reprenez pied lucidement, sans idéaliser ce qui vous coûtait.',
    accent: '#5B6472',
    accentLight: '#9FAAB8',
    accentBorder: 'rgba(91, 100, 114, 0.35)',
    accentSoft: 'rgba(91, 100, 114, 0.10)',
  },
  {
    name: 'Communication, Conflits & Posture',
    shortLabel: 'Communication',
    order: 6,
    baselineCount: 15,
    scope:
      'Désaccords, asymétries relationnelles, limites, négociation et communication H/F.',
    b2cHook: 'Posez vos limites sans escalade et sortez des dialogues de sourds.',
    accent: '#866931',
    accentLight: '#D0B47B',
    accentBorder: 'rgba(134, 105, 49, 0.35)',
    accentSoft: 'rgba(134, 105, 49, 0.10)',
  },
  {
    name: 'Désir, Sexualité & Intimité',
    shortLabel: 'Intimité',
    order: 7,
    baselineCount: 9,
    scope: 'Attraction, désir, passion, intimité physique et émotionnelle.',
    b2cHook: 'Ravivez l’attraction et cultivez une proximité sincère et alignée.',
    accent: '#8C4859',
    accentLight: '#D18FA0',
    accentBorder: 'rgba(140, 72, 89, 0.35)',
    accentSoft: 'rgba(140, 72, 89, 0.10)',
  },
] as const;

const CATEGORY_MAP = new Map<string, DyadCategoryMeta>(
  DYAD_CATEGORIES.map((category) => [category.name, category])
);

const FALLBACK_CATEGORY_META: DyadCategoryMeta = {
  name: 'Théories, Valeur & Sociologie H/F' as DyadCategoryName,
  shortLabel: 'Autres',
  order: 99,
  baselineCount: 0,
  scope: 'Entrée additionnelle provenant directement de l’onglet Dyad.',
  b2cHook: 'Un outil supplémentaire pour éclairer vos décisions relationnelles.',
  accent: '#5B6472',
  accentLight: '#9FAAB8',
  accentBorder: 'rgba(91, 100, 114, 0.35)',
  accentSoft: 'rgba(91, 100, 114, 0.10)',
};

export function getCategoryMeta(categoryName: string): DyadCategoryMeta {
  const exact = CATEGORY_MAP.get(categoryName);
  if (exact) return exact;
  return {
    ...FALLBACK_CATEGORY_META,
    name: categoryName as DyadCategoryName,
    shortLabel: categoryName,
  };
}
