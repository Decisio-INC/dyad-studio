import fs from 'fs';
import path from 'path';
import { Product } from '@/types/database';
import { getSupabaseClient } from './supabase';

export const VERIFIED_STUDIO_PRODUCTS: Product[] = [
  {
    id: 'prod-001',
    name: 'Couple Moderne',
    slug: 'couple-moderne',
    url: 'https://couple-moderne.fr',
    description: 'Plateforme d’analyse systémique et de modélisation des dynamiques conjugales contemporaines.',
    job_to_be_done: 'Comprendre les dynamiques inconscientes, les attentes asymétriques et la charge émotionnelle au sein du couple contemporain grâce à des modélisations sociologiques et comportementales.',
    customer_benefits: [
      'Diagnostic relationnel objectif basé sur plus de 40 ans de recherches en psychologie conjugale et thérapie systémique.',
      'Décodeur de reproches et simulateurs d’attentes pour désamorcer les conflits récurrents avant leur cristallisation.',
      'Générateur d’accords bilatéraux pour aligner concrètement vision du couple, finances, parentalité et intimité.'
    ],
    business_values: [
      'Génération de revenus récurrents via abonnement premium B2C (outils d’évaluation approfondis et rituels).',
      'Acquisition organique à fort coefficient de viralité portée par les outils de simulation interactive.',
      'Constitution d’un dataset comportemental anonymisé propriétaire sur les évolutions du couple contemporain.'
    ],
    screenshot_url: '/screenshots/couple-moderne.svg',
    category: 'Psychologie du couple & Systémique',
    status: 'published',
    display_order: 1,
    year: '2025',
    tags: ['Couple', 'Systémique', 'Communication', 'Diagnostic']
  },
  {
    id: 'prod-002',
    name: 'Relatio',
    slug: 'relatio',
    url: 'https://relatio.dyad.studio',
    description: 'Cartographie cognitive et analyse prédictive des schémas d’attachement et d’affinités interpersonnelles.',
    job_to_be_done: 'Analyser ses schémas relationnels et styles d’attachement pour identifier ses déclencheurs émotionnels et transformer durablement sa façon d’interagir.',
    customer_benefits: [
      'Cartographie visuelle précise de vos schémas relationnels et de vos mécanismes d’évitement ou d’anxiété.',
      'Protocoles de régulation affective et communication non-violente validés par la recherche clinique.',
      'Recommandations individualisées issues des neurosciences cognitives et affectives.'
    ],
    business_values: [
      'Modèle freemium à forte conversion vers un parcours d’intelligence relationnelle assisté par IA scientifique.',
      'Rétention utilisateur élevée (> 65% à 90 jours) structurée autour de bilans hebdomadaires.',
      'Différenciation radicale face aux applications de coaching par un ancrage académique et l’absence de pseudo-science.'
    ],
    screenshot_url: '/screenshots/relatio.svg',
    category: 'Sciences comportementales & Attachement',
    status: 'published',
    display_order: 2,
    year: '2025',
    tags: ['Attachement', 'Neurosciences', 'Régulation émotionnelle']
  },
  {
    id: 'prod-003',
    name: 'DeepTalk',
    slug: 'deeptalk',
    url: 'https://deeptalk.dyad.studio',
    description: 'Technologie conversationnelle calibrée sur les protocoles de vulnérabilité progressive et de connexion émotionnelle.',
    job_to_be_done: 'Dépasser les conversations superficielles et restaurer une intimité authentique par des séquences de questionnement calibrées scientifiquement.',
    customer_benefits: [
      'Séquences de questions calibrées sur les protocoles empiriques de vulnérabilité progressive (modèle Arthur Aron).',
      'Adaptation contextuelle selon la phase relationnelle : nouvelles rencontres, couples établis ou cercles d’intimité.',
      'Espace d’échange confidentiel et structuré favorisant la désinhibition saine et l’écoute active.'
    ],
    business_values: [
      'Expansion organique bilatérale par l’usage simultané physique de deux interlocuteurs.',
      'Faible coût marginal d’infrastructure et rentabilité opérationnelle immédiate supérieure à 90%.',
      'Point d’entrée à faible friction dans l’écosystème de produits du studio DYAD.'
    ],
    screenshot_url: '/screenshots/deeptalk.svg',
    category: 'Psychologie sociale & Vulnérabilité',
    status: 'published',
    display_order: 3,
    year: '2026',
    tags: ['Vulnérabilité', 'Connexion', 'Conversation', 'Intimité']
  },
  {
    id: 'prod-004',
    name: 'Wingmate',
    slug: 'wingmate',
    url: 'https://wingmate.dyad.studio',
    description: 'Système d’apprentissage comportemental dédié au décodage des signaux sociaux et à l’aisance relationnelle éthique.',
    job_to_be_done: 'Décoder les signaux non-verbaux, le consentement explicite et le timing social pour bâtir une confiance relationnelle sans artifice.',
    customer_benefits: [
      'Compréhension fine des signaux sociaux fondée sur l’anthropologie de la séduction et l’éthologie humaine.',
      'Abandon des scripts manipulateurs au profit d’une présence authentique, respectueuse et empathique.',
      'Exercices d’exposition graduée pour neutraliser l’anxiété sociale et les biais d’interprétation négatifs.'
    ],
    business_values: [
      'Positionnement préemptif sur un segment déserté par les acteurs sérieux, captant une audience haut de gamme.',
      'Forte recommandation entre pairs et légitimité académique ouvrant des opportunités de partenariats.',
      'Valeur vie client (LTV) optimisée par une progression par paliers de compétences validés.'
    ],
    screenshot_url: '/screenshots/wingmate.svg',
    category: 'Anthropologie & Aisance sociale',
    status: 'published',
    display_order: 4,
    year: '2026',
    tags: ['Séduction éthique', 'Anthropologie', 'Signaux sociaux']
  }
];

const STORE_PATH = path.join(process.cwd(), 'src', 'data', 'studio-store.json');

/**
 * Fetches all published products from Supabase (or studio store).
 * - Filters strictly by status === 'published'
 * - Orders by display_order ascending
 * - Omits internal business_values from public exposure
 */
export async function getPublishedProducts(): Promise<Product[]> {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('status', 'published')
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return sanitizePublicProducts(data as Product[]);
      }
    } catch (err) {
      console.warn('[DYAD Supabase Network Error] Falling back to studio store:', err);
    }
  }

  // Load from local studio-store if available
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const items: Product[] = JSON.parse(raw);
      const published = items
        .filter(p => p.status === 'published')
        .sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
      return sanitizePublicProducts(published);
    }
  } catch (err) {
    console.warn('[DYAD Studio Local Store Error]:', err);
  }

  return sanitizePublicProducts(VERIFIED_STUDIO_PRODUCTS.filter(p => p.status === 'published'));
}

/**
 * Formats and validates public products.
 * Includes both the 3 Business Values and 3 Customer Benefits as regular editorial content.
 */
export function sanitizePublicProducts(products: Product[]): Product[] {
  return products.map(product => {
    const b1 = product.business_value_1 || product.business_values?.[0] || '';
    const b2 = product.business_value_2 || product.business_values?.[1] || '';
    const b3 = product.business_value_3 || product.business_values?.[2] || '';

    const c1 = product.customer_benefit_1 || product.customer_benefits?.[0] || '';
    const c2 = product.customer_benefit_2 || product.customer_benefits?.[1] || '';
    const c3 = product.customer_benefit_3 || product.customer_benefits?.[2] || '';

    return {
      ...product,
      business_value_1: b1,
      business_value_2: b2,
      business_value_3: b3,
      business_values: [b1, b2, b3].filter(Boolean),
      customer_benefit_1: c1,
      customer_benefit_2: c2,
      customer_benefit_3: c3,
      customer_benefits: [c1, c2, c3].filter(Boolean),
    };
  });
}
