import { DyadCategoryMeta, DyadCategoryName } from '@/types/dyad';

export const DYAD_CATEGORIES: readonly DyadCategoryMeta[] = [
  {
    name: 'Rencontres, Séduction & Marché Amoureux',
    shortLabel: 'Rencontres & Marché',
    order: 1,
    baselineCount: 39,
    scope:
      "Rencontres initiales, séduction, signaux d'intérêt, sélection et marché des rencontres.",
    accent: '#C29578',
    accentBorder: 'rgba(194, 149, 120, 0.45)',
    accentSoft: 'rgba(194, 149, 120, 0.12)',
  },
  {
    name: 'Couple, Stabilité & Engagement',
    shortLabel: 'Couple & Stabilité',
    order: 2,
    baselineCount: 37,
    scope:
      'Construction durable, compatibilité, projection long terme, viabilité et vie de couple.',
    accent: '#7FA39A',
    accentBorder: 'rgba(127, 163, 154, 0.45)',
    accentSoft: 'rgba(127, 163, 154, 0.12)',
  },
  {
    name: 'Théories, Valeur & Sociologie H/F',
    shortLabel: 'Théories & Sociologie',
    order: 3,
    baselineCount: 29,
    scope:
      'Grilles comportementales, sociologiques, anthropologiques ou décisionnelles H/F.',
    accent: '#9A97B8',
    accentBorder: 'rgba(154, 151, 184, 0.45)',
    accentSoft: 'rgba(154, 151, 184, 0.12)',
  },
  {
    name: 'Attachement & Cycles Émotionnels',
    shortLabel: 'Attachement & Cycles',
    order: 4,
    baselineCount: 23,
    scope:
      "Styles d'attachement, boucles poursuite-retrait, limérence et régulation émotionnelle.",
    accent: '#7F9EB5',
    accentBorder: 'rgba(127, 158, 181, 0.45)',
    accentSoft: 'rgba(127, 158, 181, 0.12)',
  },
  {
    name: 'Rupture & Reconstruction',
    shortLabel: 'Rupture & Reconstruction',
    order: 5,
    baselineCount: 19,
    scope:
      'Séparation, deuil amoureux, détachement post-rupture et autonomie affective.',
    accent: '#9DA3A8',
    accentBorder: 'rgba(157, 163, 168, 0.45)',
    accentSoft: 'rgba(157, 163, 168, 0.12)',
  },
  {
    name: 'Communication, Conflits & Posture',
    shortLabel: 'Communication & Posture',
    order: 6,
    baselineCount: 15,
    scope:
      'Désaccords, asymétries relationnelles, limites, négociation et communication H/F.',
    accent: '#B5A27A',
    accentBorder: 'rgba(181, 162, 122, 0.45)',
    accentSoft: 'rgba(181, 162, 122, 0.12)',
  },
  {
    name: 'Désir, Sexualité & Intimité',
    shortLabel: 'Désir & Intimité',
    order: 7,
    baselineCount: 9,
    scope: 'Attraction, désir, passion, intimité physique et émotionnelle.',
    accent: '#B0848D',
    accentBorder: 'rgba(176, 132, 141, 0.45)',
    accentSoft: 'rgba(176, 132, 141, 0.12)',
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
  accent: '#8B8B94',
  accentBorder: 'rgba(139, 139, 148, 0.45)',
  accentSoft: 'rgba(139, 139, 148, 0.12)',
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
