import fs from 'fs';
import path from 'path';

const projectRoot = 'C:/Users/jerom/.gemini/antigravity/scratch/dyad';

// 1. Clean Products Data with 100% correct UTF-8 French
const cleanProducts = [
  {
    id: "prod-001",
    name: "Couple Moderne",
    slug: "couple-moderne",
    url: "https://couple-moderne.fr",
    description: "Plateforme d’analyse systémique et de modélisation des dynamiques conjugales contemporaines.",
    job_to_be_done: "Comprendre les dynamiques inconscientes, les attentes asymétriques et la charge émotionnelle au sein du couple contemporain grâce à des modélisations sociologiques et comportementales.",
    business_value_1: "Génération de revenus récurrents via abonnement premium B2C (outils d’évaluation approfondis et rituels).",
    business_value_2: "Acquisition organique à fort coefficient de viralité portée par les outils de simulation interactive.",
    business_value_3: "Constitution d’un dataset comportemental anonymisé propriétaire sur les évolutions du couple contemporain.",
    business_values: [
      "Génération de revenus récurrents via abonnement premium B2C (outils d’évaluation approfondis et rituels).",
      "Acquisition organique à fort coefficient de viralité portée par les outils de simulation interactive.",
      "Constitution d’un dataset comportemental anonymisé propriétaire sur les évolutions du couple contemporain."
    ],
    customer_benefit_1: "Diagnostic relationnel objectif basé sur plus de 40 ans de recherches en psychologie conjugale et thérapie systémique.",
    customer_benefit_2: "Décodeur de reproches et simulateurs d’attentes pour désamorcer les conflits récurrents avant leur cristallisation.",
    customer_benefit_3: "Générateur d’accords bilatéraux pour aligner concrètement vision du couple, finances, parentalité et intimité.",
    customer_benefits: [
      "Diagnostic relationnel objectif basé sur plus de 40 ans de recherches en psychologie conjugale et thérapie systémique.",
      "Décodeur de reproches et simulateurs d’attentes pour désamorcer les conflits récurrents avant leur cristallisation.",
      "Générateur d’accords bilatéraux pour aligner concrètement vision du couple, finances, parentalité et intimité."
    ],
    screenshot_url: "/screenshots/couple-moderne.svg",
    category: "Psychologie du couple & Systémique",
    status: "published",
    display_order: 1,
    year: "2025",
    tags: ["Couple", "Systémique", "Communication", "Diagnostic"],
    created_at: "2026-11-20T00:00:00.000Z",
    updated_at: "2026-11-20T00:00:00.000Z"
  },
  {
    id: "prod-002",
    name: "Relatio",
    slug: "relatio",
    url: "https://relatio.dyad.studio",
    description: "Cartographie cognitive et analyse prédictive des schémas d’attachement et d’affinités interpersonnelles.",
    job_to_be_done: "Analyser ses schémas relationnels et styles d’attachement pour identifier ses déclencheurs émotionnels et transformer durablement sa façon d’interagir.",
    business_value_1: "Modèle freemium à forte conversion vers un parcours d’intelligence relationnelle assisté par IA scientifique.",
    business_value_2: "Rétention utilisateur élevée (> 65% à 90 jours) structurée autour de bilans hebdomadaires.",
    business_value_3: "Différenciation radicale face aux applications de coaching par un ancrage académique et l’absence de pseudo-science.",
    business_values: [
      "Modèle freemium à forte conversion vers un parcours d’intelligence relationnelle assisté par IA scientifique.",
      "Rétention utilisateur élevée (> 65% à 90 jours) structurée autour de bilans hebdomadaires.",
      "Différenciation radicale face aux applications de coaching par un ancrage académique et l’absence de pseudo-science."
    ],
    customer_benefit_1: "Cartographie visuelle précise de vos schémas relationnels et de vos mécanismes d’évitement ou d’anxiété.",
    customer_benefit_2: "Protocoles de régulation affective et communication non-violente validés par la recherche clinique.",
    customer_benefit_3: "Recommandations individualisées issues des neurosciences cognitives et affectives.",
    customer_benefits: [
      "Cartographie visuelle précise de vos schémas relationnels et de vos mécanismes d’évitement ou d’anxiété.",
      "Protocoles de régulation affective et communication non-violente validés par la recherche clinique.",
      "Recommandations individualisées issues des neurosciences cognitives et affectives."
    ],
    screenshot_url: "/screenshots/relatio.svg",
    category: "Théorie de l'attachement & Cognition",
    status: "published",
    display_order: 2,
    year: "2025",
    tags: ["Attachement", "Cartographie", "Neurosciences", "Introspection"],
    created_at: "2026-11-20T00:00:00.000Z",
    updated_at: "2026-11-20T00:00:00.000Z"
  },
  {
    id: "prod-003",
    name: "DeepTalk",
    slug: "deeptalk",
    url: "https://deeptalk.dyad.studio",
    description: "Technologie conversationnelle calibrée sur les protocoles de vulnérabilité progressive et de connexion émotionnelle.",
    job_to_be_done: "Dépasser les conversations superficielles et restaurer une intimité authentique par des séquences de questionnement calibrées scientifiquement.",
    business_value_1: "Expansion organique bilatérale par l’usage simultané physique de deux interlocuteurs.",
    business_value_2: "Faible coût marginal d’infrastructure et rentabilité opérationnelle immédiate supérieure à 90%.",
    business_value_3: "Point d’entrée à faible friction dans l’écosystème de produits du studio DYAD.",
    business_values: [
      "Expansion organique bilatérale par l’usage simultané physique de deux interlocuteurs.",
      "Faible coût marginal d’infrastructure et rentabilité opérationnelle immédiate supérieure à 90%.",
      "Point d’entrée à faible friction dans l’écosystème de produits du studio DYAD."
    ],
    customer_benefit_1: "Séquences de questions calibrées sur les protocoles empiriques de vulnérabilité progressive (modèle Arthur Aron).",
    customer_benefit_2: "Adaptation contextuelle selon la phase relationnelle : nouvelles rencontres, couples établis ou cercles d’intimité.",
    customer_benefit_3: "Espace d’échange confidentiel et structuré favorisant la désinhibition saine et l’écoute active.",
    customer_benefits: [
      "Séquences de questions calibrées sur les protocoles empiriques de vulnérabilité progressive (modèle Arthur Aron).",
      "Adaptation contextuelle selon la phase relationnelle : nouvelles rencontres, couples établis ou cercles d’intimité.",
      "Espace d’échange confidentiel et structuré favorisant la désinhibition saine et l’écoute active."
    ],
    screenshot_url: "/screenshots/deeptalk.svg",
    category: "Psychologie sociale & Vulnérabilité",
    status: "published",
    display_order: 3,
    year: "2026",
    tags: ["Vulnérabilité", "Connexion", "Conversation", "Intimité"],
    created_at: "2026-11-20T00:00:00.000Z",
    updated_at: "2026-11-20T00:00:00.000Z"
  },
  {
    id: "prod-004",
    name: "Wingmate",
    slug: "wingmate",
    url: "https://wingmate.dyad.studio",
    description: "Système d’apprentissage comportemental dédié au décodage des signaux sociaux et à l’aisance relationnelle éthique.",
    job_to_be_done: "Décoder les signaux non-verbaux, le consentement explicite et le timing social pour bâtir une confiance relationnelle sans artifice.",
    business_value_1: "Positionnement préemptif sur un segment déserté par les acteurs sérieux, captant une audience haut de gamme.",
    business_value_2: "Forte recommandation entre pairs et légitimité académique ouvrant des opportunités de partenariats.",
    business_value_3: "Valeur vie client (LTV) optimisée par une progression par paliers de compétences validés.",
    business_values: [
      "Positionnement préemptif sur un segment déserté par les acteurs sérieux, captant une audience haut de gamme.",
      "Forte recommandation entre pairs et légitimité académique ouvrant des opportunités de partenariats.",
      "Valeur vie client (LTV) optimisée par une progression par paliers de compétences validés."
    ],
    customer_benefit_1: "Compréhension fine des signaux sociaux fondée sur l’anthropologie de la séduction et l’éthologie humaine.",
    customer_benefit_2: "Abandon des scripts manipulateurs au profit d’une présence authentique, respectueuse et empathique.",
    customer_benefit_3: "Exercices d’exposition graduée pour neutraliser l’anxiété sociale et les biais d’interprétation négatifs.",
    customer_benefits: [
      "Compréhension fine des signaux sociaux fondée sur l’anthropologie de la séduction et l’éthologie humaine.",
      "Abandon des scripts manipulateurs au profit d’une présence authentique, respectueuse et empathique.",
      "Exercices d’exposition graduée pour neutraliser l’anxiété sociale et les biais d’interprétation négatifs."
    ],
    screenshot_url: "/screenshots/wingmate.svg",
    category: "Anthropologie & Aisance sociale",
    status: "published",
    display_order: 4,
    year: "2026",
    tags: ["Séduction éthique", "Anthropologie", "Signaux sociaux"],
    created_at: "2026-11-20T00:00:00.000Z",
    updated_at: "2026-11-20T00:00:00.000Z"
  }
];

// Write cleaned store
fs.writeFileSync(
  path.join(projectRoot, 'src/data/studio-store.json'),
  JSON.stringify(cleanProducts, null, 2),
  'utf8'
);

console.log('Successfully updated studio-store.json with clean UTF-8 French!');
