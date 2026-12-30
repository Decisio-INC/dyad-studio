import fs from 'fs';
import path from 'path';

const projectRoot = 'C:/Users/jerom/.gemini/antigravity/scratch/dyad';

// 1. Clean Products Data
const productsData = [
  {
    id: "prod-001",
    name: "Couple Moderne",
    slug: "couple-moderne",
    url: "https://couple-moderne.fr",
    category: "Thérapie Systémique & Dynamiques Conjugales",
    status: "published",
    version: "v2.4 Live",
    job_to_be_done: "Comprendre les dynamiques inconscientes, les attentes asymétriques et la charge émotionnelle au sein du couple contemporain grâce à des modélisations sociologiques et systémiques.",
    description: "Plateforme d’analyse systémique et de modélisation des dynamiques conjugales contemporaines.",
    jtbd: "Comprendre les dynamiques inconscientes, les attentes asymétriques et la charge émotionnelle au sein du couple contemporain grâce à des modélisations sociologiques et systémiques.",
    business_value_1: "Monétisation récurrente via abonnement B2C aux protocoles cliniques.",
    business_value_2: "Acquisition organique portée par les simulateurs d'attentes.",
    business_value_3: "Constitution d'un dataset comportemental anonymisé propriétaire.",
    business_values: [
      "Monétisation récurrente via abonnement B2C aux protocoles cliniques.",
      "Acquisition organique portée par les simulateurs d'attentes.",
      "Constitution d'un dataset comportemental anonymisé propriétaire."
    ],
    customer_benefit_1: "Diagnostic relationnel objectif basé sur plus de 40 ans de recherches cliniques (méthode John Gottman).",
    customer_benefit_2: "Décodeur de reproches et simulateurs d'attentes pour désamorcer les conflits récurrents avant leur cristallisation.",
    customer_benefit_3: "Générateur d'accords bilatéraux pour aligner concrètement vision du couple, finances, parentalité et intimité.",
    customer_benefits: [
      "Diagnostic relationnel objectif basé sur plus de 40 ans de recherches cliniques (méthode John Gottman).",
      "Décodeur de reproches et simulateurs d'attentes pour désamorcer les conflits récurrents avant leur cristallisation.",
      "Générateur d'accords bilatéraux pour aligner concrètement vision du couple, finances, parentalité et intimité."
    ],
    screenshot_url: "/screenshots/couple-moderne.svg",
    display_order: 1,
    year: "2025",
    tags: ["Couple", "Systémique", "Communication"],
    mockup_screen: {
      brand: "COUPLE MODERNE",
      headline: "INDICE D'ALIGNEMENT CONJUGAL",
      metric: "87.4%",
      badge: "Zone de sécurité émotionnelle",
      protocol: "Protocole actif : Désarmer la critique",
      desc: "Transformation des reproches implicites en besoins formulés selon le ratio 5:1 de Gottman."
    }
  },
  {
    id: "prod-002",
    name: "Relatio",
    slug: "relatio",
    url: "https://relatio.dyad.studio",
    category: "Théorie de l'Attachement & Cartographie Cognitive",
    status: "published",
    version: "v1.8 Live",
    job_to_be_done: "Analyser ses schémas relationnels et styles d'attachement pour identifier ses déclencheurs émotionnels et transformer durablement sa façon d'interagir avec autrui.",
    description: "Cartographie cognitive et analyse prédictive des schémas d’attachement et d’affinités interpersonnelles.",
    jtbd: "Analyser ses schémas relationnels et styles d'attachement pour identifier ses déclencheurs émotionnels et transformer durablement sa façon d'interagir avec autrui.",
    business_value_1: "Modèle freemium à forte conversion vers un parcours d’intelligence relationnelle.",
    business_value_2: "Rétention utilisateur élevée (> 65% à 90 jours).",
    business_value_3: "Différenciation radicale par un ancrage académique rigoureux.",
    business_values: [
      "Modèle freemium à forte conversion vers un parcours d’intelligence relationnelle.",
      "Rétention utilisateur élevée (> 65% à 90 jours).",
      "Différenciation radicale par un ancrage académique rigoureux."
    ],
    customer_benefit_1: "Cartographie visuelle précise de vos schémas relationnels et de vos mécanismes d'évitement ou d'anxiété.",
    customer_benefit_2: "Protocoles de régulation affective et communication non-violente validés par la recherche clinique.",
    customer_benefit_3: "Recommandations individualisées issues des neurosciences cognitives et affectives.",
    customer_benefits: [
      "Cartographie visuelle précise de vos schémas relationnels et de vos mécanismes d'évitement ou d'anxiété.",
      "Protocoles de régulation affective et communication non-violente validés par la recherche clinique.",
      "Recommandations individualisées issues des neurosciences cognitives et affectives."
    ],
    screenshot_url: "/screenshots/relatio.svg",
    display_order: 2,
    year: "2025",
    tags: ["Attachement", "Cartographie", "Neurosciences"],
    mockup_screen: {
      brand: "RELATIO",
      headline: "STYLE D'ATTACHEMENT DOMINANT",
      metric: "Sécure / Anxieux",
      badge: "Spectre de régulation : 68%",
      protocol: "Déclencheur identifié : Silence prolongé",
      desc: "Activation du système d'hypervigilance. Recommandation : différer la réaction de 20 minutes."
    }
  },
  {
    id: "prod-003",
    name: "DeepTalk",
    slug: "deeptalk",
    url: "https://deeptalk.dyad.studio",
    category: "Psychologie Sociale & Connexion Émotionnelle",
    status: "published",
    version: "v3.1 Live",
    job_to_be_done: "Dépasser les conversations superficielles et restaurer une intimité authentique par des séquences de questionnement calibrées scientifiquement sur la vulnérabilité réciproque.",
    description: "Technologie conversationnelle calibrée sur les protocoles de vulnérabilité progressive et de connexion émotionnelle.",
    jtbd: "Dépasser les conversations superficielles et restaurer une intimité authentique par des séquences de questionnement calibrées scientifiquement sur la vulnérabilité réciproque.",
    business_value_1: "Expansion organique bilatérale par l'usage simultané physique à deux.",
    business_value_2: "Marge opérationnelle immédiate supérieure à 90%.",
    business_value_3: "Porte d'entrée à faible friction dans l'écosystème DYAD.",
    business_values: [
      "Expansion organique bilatérale par l'usage simultané physique à deux.",
      "Marge opérationnelle immédiate supérieure à 90%.",
      "Porte d'entrée à faible friction dans l'écosystème DYAD."
    ],
    customer_benefit_1: "Séquences de questions calibrées sur les protocoles empiriques de vulnérabilité progressive (modèle Arthur Aron).",
    customer_benefit_2: "Adaptation contextuelle selon la phase : nouvelles rencontres, couples établis ou cercles d'intimité.",
    customer_benefit_3: "Espace d'échange confidentiel et structuré favorisant la désinhibition saine et l'écoute active.",
    customer_benefits: [
      "Séquences de questions calibrées sur les protocoles empiriques de vulnérabilité progressive (modèle Arthur Aron).",
      "Adaptation contextuelle selon la phase : nouvelles rencontres, couples établis ou cercles d'intimité.",
      "Espace d'échange confidentiel et structuré favorisant la désinhibition saine et l'écoute active."
    ],
    screenshot_url: "/screenshots/deeptalk.svg",
    display_order: 3,
    year: "2026",
    tags: ["Vulnérabilité", "Conversation", "Intimité"],
    mockup_screen: {
      brand: "DEEPTALK",
      headline: "PROTOCOLE ARTHUR ARON",
      metric: "Niveau 3/3",
      badge: "Palier Intimité Émotionnelle",
      protocol: "Question de vulnérabilité active",
      desc: "« Quelle est la chose la plus vulnérable que vous n'avez jamais osé formuler à haute voix ? »"
    }
  },
  {
    id: "prod-004",
    name: "Wingmate",
    slug: "wingmate",
    url: "https://wingmate.dyad.studio",
    category: "Anthropologie Relationnelle & Éthologie Humaine",
    status: "published",
    version: "v2.0 Live",
    job_to_be_done: "Décoder les signaux non-verbaux, le consentement explicite et le timing social pour bâtir une confiance relationnelle sans artifice, sans manipulation ni scripts toxiques.",
    description: "Système d’apprentissage comportemental dédié au décodage des signaux sociaux et à l’aisance relationnelle éthique.",
    jtbd: "Décoder les signaux non-verbaux, le consentement explicite et le timing social pour bâtir une confiance relationnelle sans artifice, sans manipulation ni scripts toxiques.",
    business_value_1: "Positionnement premium préemptif sur l'aisance éthique.",
    business_value_2: "Recommandation par les pairs et légitimité académique.",
    business_value_3: "Progression par paliers d'apprentissage mesurables.",
    business_values: [
      "Positionnement premium préemptif sur l'aisance éthique.",
      "Recommandation par les pairs et légitimité académique.",
      "Progression par paliers d'apprentissage mesurables."
    ],
    customer_benefit_1: "Compréhension fine des signaux sociaux fondée sur l'anthropologie de la séduction et l'éthologie humaine.",
    customer_benefit_2: "Abandon des scripts manipulateurs au profit d'une présence authentique, respectueuse et empathique.",
    customer_benefit_3: "Exercices d'exposition graduée pour neutraliser l'anxiété sociale et les biais d'interprétation négatifs.",
    customer_benefits: [
      "Compréhension fine des signaux sociaux fondée sur l'anthropologie de la séduction et l'éthologie humaine.",
      "Abandon des scripts manipulateurs au profit d'une présence authentique, respectueuse et empathique.",
      "Exercices d'exposition graduée pour neutraliser l'anxiété sociale et les biais d'interprétation négatifs."
    ],
    screenshot_url: "/screenshots/wingmate.svg",
    display_order: 4,
    year: "2026",
    tags: ["Signaux sociaux", "Anthropologie", "Aisance éthique"],
    mockup_screen: {
      brand: "WINGMATE",
      headline: "DÉCODAGE CONTEXTUEL",
      metric: "Signaux d'Ouverture",
      badge: "Consentement & Timing validés",
      protocol: "Exercice d'exposition : Approche naturelle",
      desc: "Désamorçage de l'anxiété de rejet par ancrage dans la réalité immédiate et neutralisation du jugement."
    }
  }
];

// Write cleaned store
fs.writeFileSync(
  path.join(projectRoot, 'src/data/studio-store.json'),
  JSON.stringify(productsData, null, 2),
  'utf8'
);

console.log('Successfully written studio-store.json with both job_to_be_done and customer_benefits!');
