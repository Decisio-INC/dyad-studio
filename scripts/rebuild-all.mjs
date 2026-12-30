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
    problem: "L'accumulation silencieuse de reproches et le décalage d'attentes non formulées qui créent une charge mentale affective et usent le couple au quotidien.",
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
    tags: ["Couple", "Systémique", "Communication"]
  },
  {
    id: "prod-002",
    name: "Relatio",
    slug: "relatio",
    url: "https://relatio.dyad.studio",
    category: "Théorie de l'Attachement & Cartographie Cognitive",
    status: "published",
    version: "v1.8 Live",
    problem: "La répétition inconsciente de schémas d'attachement anxieux ou évitants qui sabotent les relations et entretiennent une insécurité affective.",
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
    tags: ["Attachement", "Cartographie", "Neurosciences"]
  },
  {
    id: "prod-003",
    name: "DeepTalk",
    slug: "deeptalk",
    url: "https://deeptalk.dyad.studio",
    category: "Psychologie Sociale & Connexion Émotionnelle",
    status: "published",
    version: "v3.1 Live",
    problem: "L'érosion de l'intimité causée par des échanges réduits à la logistique du quotidien et la difficulté d'engager des conversations vulnérables et profondes.",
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
    tags: ["Vulnérabilité", "Conversation", "Intimité"]
  },
  {
    id: "prod-004",
    name: "Wingmate",
    slug: "wingmate",
    url: "https://wingmate.dyad.studio",
    category: "Anthropologie Relationnelle & Éthologie Humaine",
    status: "published",
    version: "v2.0 Live",
    problem: "L'anxiété d'approche lors des premières rencontres et le recours contre-productif à des scripts de séduction artificiels qui détruisent la confiance réciproque.",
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
    tags: ["Signaux sociaux", "Anthropologie", "Aisance éthique"]
  }
];

const theoriesData = [
  {
    id: "th-01",
    name: "Psychologie Clinique & Systémique",
    epistemicStatus: "Consensus Clinique",
    description: "Théorie de l'attachement de John Bowlby, schémas cognitifs interpersonnels de Jeffrey Young et régulation émotionnelle des partenaires.",
    author: "John Bowlby · Sue Johnson",
    focus: "Thérapies systémiques, TCC du couple et schémas relationnels précoces."
  },
  {
    id: "th-02",
    name: "Neurosciences Affectives & Biologie",
    epistemicStatus: "Données Biologiques & IRMf",
    description: "Cartographie des circuits neurochimiques (ocytocine, dopamine, vasopressine) impliqués dans la récompense, le lien d'attachement et la désescalade du stress.",
    author: "Helen Fisher · Jaak Panksepp",
    focus: "Circuits dopaminergiques de l'attirance et neurobiologie du lien pérenne."
  },
  {
    id: "th-03",
    name: "Sexologie & Médecine Sexuelle",
    epistemicStatus: "Consensus Physiologique & Clinique",
    description: "Modèle du double contrôle de Bancroft & Janssen (inhibition vs excitation), modèle circulaire du désir de Rosemary Basson et réactivité intime.",
    author: "John Bancroft · Rosemary Basson",
    focus: "Divergences de désir, homéostasie sexuelle du couple et sécurité affective."
  },
  {
    id: "th-04",
    name: "Sociologie des Relations & Capitalisme Affectif",
    epistemicStatus: "Données Structurelles",
    description: "Analyse sociologique des mutations contemporaines de la conjugalité, impact des plateformes numériques sur le sentiment et paradoxe du choix relationnel.",
    author: "Eva Illouz · Anthony Giddens",
    focus: "Capitalisme émotionnel, marchandisation du désir et désillusion amoureuse moderne."
  },
  {
    id: "th-05",
    name: "Anthropologie & Éthologie Humaine",
    epistemicStatus: "Invariants Évolutifs",
    description: "Étude comparative des systèmes d'accouplement, des rituels de séduction universels à travers les civilisations et des invariants évolutifs de l'espèce.",
    author: "Claude Lévi-Strauss · David Buss",
    focus: "Stratégies d'alliance, investissement parental et morphologie des contrats intimes."
  },
  {
    id: "th-06",
    name: "Psychologie Sociale & Vulnérabilité",
    epistemicStatus: "Expérimentations Contrôlées",
    description: "Protocoles empiriques de génération accélérée de proximité interpersonnelle par divulgation de soi progressive et réciproque.",
    author: "Arthur Aron · Caryl Rusbult",
    focus: "Parcours des 36 questions, modèle d'interdépendance et induction de confiance."
  },
  {
    id: "th-07",
    name: "Thérapie Systémique & Modélisation Mathématique",
    epistemicStatus: "Laboratoire de Recherche Conjugale",
    description: "Modélisation prédictive de la stabilité conjugale (ratio 5:1 de Gottman, détection des 4 cavaliers de l'apocalypse et rituels d'apaisement physiologique).",
    author: "John & Julie Gottman",
    focus: "Évaluation clinique longitudinale, détection de la méprise et régulation du rythme cardiaque."
  },
  {
    id: "th-08",
    name: "Sciences Comportementales & Architecture de Choix",
    epistemicStatus: "Nudges & Cognition",
    description: "Compréhension des architectures de choix facilitant la bienveillance, la communication transparente et l'adoption d'habitudes relationnelles saines.",
    author: "Daniel Kahneman · BJ Fogg",
    focus: "Réciprocité, engagement progressif et réduction des frictions de communication."
  }
];

// Write cleaned store
fs.writeFileSync(
  path.join(projectRoot, 'src/data/studio-store.json'),
  JSON.stringify(productsData, null, 2),
  'utf8'
);

// ============================================================================
// 2. GENERATE FRONT-OFFICE index.html
// Features:
// - Authentic SVG Screenshot images inside the black iPhone chassis
// - In-iPhone live iframe test toggle ("Tester en direct")
// - Pure, direct full-size iframe preview modal (NO side-menu!)
// - Dynamic Alternating layout: Left phone / Right phone
// - Restored original typography logo: "DYAD · Studio"
// - All rich scientific disciplines (Sexology, Psychology, Neurosciences...)
// - Job to be done + 3 distinct customer benefits on dedicated lines
// - NO business values displayed
// - Discreet footer link "Studio"
// ============================================================================
const indexHtmlContent = `<!DOCTYPE html>
<html lang="fr" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DYAD — Human Relationship Intelligence Studio</title>
  <meta name="description" content="DYAD est un venture studio international qui transforme la recherche scientifique en psychologie, neurosciences, sexologie et sociologie en produits numériques d'exception.">
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'%3E%3Crect width='32' height='32' rx='8' fill='%23FFFFFF'/%3E%3Ccircle cx='12' cy='16' r='4.5' fill='%23171717'/%3E%3Ccircle cx='20' cy='16' r='4.5' fill='%23B6A18A'/%3E%3Cline x1='12' y1='16' x2='20' y2='16' stroke='%23171717' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E">
  <link rel="icon" href="icon.svg" type="image/svg+xml">
  <link rel="icon" href="./public/icon.svg" type="image/svg+xml">
  <link rel="shortcut icon" href="icon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500;1,6..72,600&display=swap" rel="stylesheet">

  <style>
    :root {
      --bg: #FFFFFF;
      --fg: #171717;
      --muted: #777777;
      --border: #EAEAEA;
      --surface: #FBFBFB;
      --surface-subtle: #F7F7F7;
      --mineral: #B6A18A;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      --font-serif: 'Newsreader', Georgia, serif;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html {
      background-color: var(--bg);
      color: var(--fg);
      font-family: var(--font-sans);
      text-rendering: optimizeLegibility;
      -webkit-font-smoothing: antialiased;
      scroll-behavior: smooth;
    }

    body {
      background-color: var(--bg);
      color: var(--fg);
      overflow-x: hidden;
      line-height: 1.6;
    }

    a { color: inherit; text-decoration: none; }
    button { cursor: pointer; font-family: inherit; border: none; background: none; }

    .container {
      max-width: 1240px;
      margin: 0 auto;
      padding: 0 32px;
    }

    .font-editorial {
      font-family: var(--font-serif);
      font-style: italic;
    }

    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .divider {
      border-top: 1px solid var(--border);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 13px 26px;
      font-size: 13px;
      font-weight: 500;
      border-radius: 9999px;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      letter-spacing: -0.01em;
      white-space: nowrap;
    }

    .btn-primary {
      background: var(--fg);
      color: #FFFFFF;
      border: 1px solid var(--fg);
    }
    .btn-primary:hover {
      background: #000000;
      transform: translateY(-1px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
    }

    .btn-secondary {
      background: #FFFFFF;
      color: var(--fg);
      border: 1px solid var(--border);
    }
    .btn-secondary:hover {
      background: var(--surface-subtle);
      border-color: #D4D4D4;
      transform: translateY(-1px);
    }

    .badge-live {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #A7F3D0;
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.02em;
    }
    .badge-live-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #10B981;
      box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.25);
    }

    /* Header */
    header.site-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 72px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
      z-index: 100;
      display: flex;
      align-items: center;
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }

    /* Original refined logo: DYAD · Studio */
    .brand-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
    }
    .brand-wordmark {
      font-weight: 600;
      font-size: 20px;
      letter-spacing: 0.2em;
      color: var(--fg);
    }
    .brand-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--mineral);
    }
    .brand-studio-label {
      font-size: 11px;
      color: var(--muted);
      letter-spacing: 0.16em;
      text-transform: uppercase;
      font-family: var(--font-sans);
      font-weight: 500;
    }

    nav.main-nav {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    nav.main-nav a {
      font-size: 13px;
      font-weight: 500;
      color: var(--muted);
      transition: color 0.2s ease;
    }
    nav.main-nav a:hover, nav.main-nav a.active {
      color: var(--fg);
    }
    nav.main-nav a .nav-pill {
      margin-left: 6px;
      background: #F0F0F0;
      color: var(--fg);
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 10px;
    }

    /* Hero */
    section.hero-section {
      padding: 160px 0 100px;
      background: #FFFFFF;
      position: relative;
    }

    .hero-eyebrow {
      display: inline-block;
      color: var(--mineral);
      margin-bottom: 24px;
      font-weight: 600;
    }

    .hero-title {
      font-size: clamp(40px, 6vw, 76px);
      font-weight: 400;
      line-height: 1.05;
      letter-spacing: -0.035em;
      margin-bottom: 28px;
      max-width: 1050px;
    }

    .hero-lead {
      font-size: 19px;
      line-height: 1.6;
      color: var(--muted);
      max-width: 760px;
      margin-bottom: 40px;
      font-weight: 300;
    }

    .hero-actions {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 60px;
    }

    /* Resonance Canvas */
    .resonance-container {
      width: 100%;
      height: 240px;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface);
      position: relative;
      overflow: hidden;
      margin-bottom: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    #resonanceCanvas {
      width: 100%;
      height: 100%;
      display: block;
    }

    .resonance-caption {
      position: absolute;
      bottom: 14px;
      right: 18px;
      font-size: 10px;
      color: var(--muted);
      pointer-events: none;
      background: rgba(255, 255, 255, 0.85);
      padding: 4px 8px;
      border-radius: 6px;
      border: 1px solid var(--border);
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      padding-top: 36px;
      border-top: 1px solid var(--border);
    }

    .metric-item h4 {
      font-size: 36px;
      font-weight: 500;
      letter-spacing: -0.03em;
      margin-bottom: 4px;
    }
    .metric-item p {
      font-size: 12px;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    /* Studio Thesis */
    section.studio-section {
      padding: 120px 0;
      background: #FFFFFF;
    }

    .section-eyebrow {
      color: var(--mineral);
      display: block;
      margin-bottom: 16px;
      font-weight: 600;
    }

    .section-heading {
      font-size: clamp(30px, 4vw, 48px);
      font-weight: 400;
      line-height: 1.15;
      letter-spacing: -0.025em;
      margin-bottom: 24px;
      max-width: 820px;
    }

    .section-desc {
      font-size: 17px;
      color: var(--muted);
      line-height: 1.6;
      max-width: 680px;
      margin-bottom: 60px;
    }

    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 36px;
    }

    .pillar-card {
      border-top: 1px solid var(--fg);
      padding-top: 24px;
    }
    .pillar-num {
      font-size: 12px;
      color: var(--mineral);
      margin-bottom: 12px;
      font-weight: 600;
    }
    .pillar-card h3 {
      font-size: 20px;
      font-weight: 500;
      margin-bottom: 12px;
      letter-spacing: -0.01em;
    }
    .pillar-card p {
      font-size: 14px;
      color: var(--muted);
      line-height: 1.6;
    }

    /* Methodology */
    section.methodology-section {
      padding: 120px 0;
      background: var(--surface);
    }

    .methodology-steps {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      margin-top: 48px;
    }

    .step-card {
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 280px;
    }
    .step-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
    }
    .step-index {
      font-size: 13px;
      font-weight: 600;
      color: var(--mineral);
    }
    .step-card h3 {
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 12px;
      letter-spacing: -0.01em;
    }
    .step-card p {
      font-size: 13px;
      color: var(--muted);
      line-height: 1.55;
    }
    .step-footer {
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid var(--border);
      font-size: 11px;
      color: var(--fg);
      font-weight: 500;
    }

    /* Disciplines / Science Section */
    section.expertise-section {
      padding: 120px 0;
      background: #FFFFFF;
    }

    .disciplines-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .discipline-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 240px;
      transition: all 0.25s ease;
      position: relative;
    }
    .discipline-card:hover {
      border-color: #B5B5B5;
      background: #FFFFFF;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
      transform: translateY(-2px);
    }
    .discipline-badge {
      font-size: 10px;
      font-family: var(--font-sans);
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 6px;
      display: inline-block;
      margin-bottom: 12px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      background: #FFFFFF;
      border: 1px solid var(--border);
      color: var(--fg);
    }
    .discipline-card h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 8px;
      line-height: 1.3;
    }
    .discipline-card p {
      font-size: 12px;
      color: var(--muted);
      line-height: 1.55;
    }
    .discipline-footer {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .discipline-author {
      font-size: 10px;
      color: var(--mineral);
      font-family: var(--font-sans);
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .discipline-focus {
      font-size: 11px;
      color: #555555;
      font-style: italic;
    }

    /* Products Section with Alternating Layout */
    section.products-section {
      padding: 130px 0;
      background: #FFFFFF;
      position: relative;
    }

    .products-header-bar {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 24px;
      margin-bottom: 60px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 28px;
    }

    .products-filter-pills {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .filter-pill {
      padding: 7px 16px;
      font-size: 12px;
      border-radius: 9999px;
      border: 1px solid var(--border);
      background: #FFFFFF;
      color: var(--muted);
      font-weight: 500;
      transition: all 0.2s ease;
    }
    .filter-pill:hover, .filter-pill.active {
      background: var(--fg);
      color: #FFFFFF;
      border-color: var(--fg);
    }

    /* Product Card */
    .product-row {
      border: 1px solid var(--border);
      border-radius: 28px;
      padding: 52px;
      margin-bottom: 56px;
      background: #FFFFFF;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
    }
    .product-row:hover {
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.04);
      border-color: #D4D4D4;
    }

    /* Normal layout: Phone on Left, Content on Right */
    .product-grid {
      display: grid;
      grid-template-columns: 360px 1fr;
      gap: 60px;
      align-items: center;
    }

    /* Alternating layout (Even products): Content on Left, Phone on Right! */
    .product-row.reverse .product-grid {
      grid-template-columns: 1fr 360px;
    }
    .product-row.reverse .iphone-showcase {
      order: 2;
    }
    .product-row.reverse .product-details {
      order: 1;
    }

    /* Black Realistic iPhone Mockup with Real Screenshot & Iframe Switcher */
    .iphone-showcase {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      position: relative;
    }

    .iphone-case {
      width: 320px;
      height: 650px;
      background: #0D0D0E;
      border-radius: 54px;
      padding: 12px;
      box-shadow: 
        0 0 0 2px #262628,
        0 24px 60px -12px rgba(0, 0, 0, 0.35),
        0 12px 24px -8px rgba(0, 0, 0, 0.2);
      position: relative;
      overflow: hidden;
      user-select: none;
    }

    /* Hardware Buttons */
    .iphone-case::before {
      content: '';
      position: absolute;
      left: -2px;
      top: 130px;
      width: 2px;
      height: 40px;
      background: #262628;
      border-radius: 2px 0 0 2px;
    }
    .iphone-case::after {
      content: '';
      position: absolute;
      right: -2px;
      top: 150px;
      width: 2px;
      height: 55px;
      background: #262628;
      border-radius: 0 2px 2px 0;
    }

    .dynamic-island {
      position: absolute;
      top: 22px;
      left: 50%;
      transform: translateX(-50%);
      width: 96px;
      height: 26px;
      background: #000000;
      border-radius: 20px;
      z-index: 25;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 9px;
    }
    .camera-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #111422;
      border: 1px solid #1C2237;
    }

    .iphone-screen {
      width: 100%;
      height: 100%;
      background: #FFFFFF;
      border-radius: 44px;
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
      border: 1px solid rgba(0, 0, 0, 0.08);
    }

    /* Screenshot Image in iPhone */
    .iphone-screenshot-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      display: block;
      transition: opacity 0.3s ease;
    }

    /* Embedded Iframe inside iPhone */
    .iphone-iframe-embed {
      width: 100%;
      height: 100%;
      border: 0;
      display: none;
      background: #FFFFFF;
    }

    /* Subtle Glass Glare */
    .iphone-glare {
      position: absolute;
      top: 0;
      left: -50%;
      width: 200%;
      height: 100%;
      background: linear-gradient(115deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 50%);
      pointer-events: none;
      z-index: 10;
    }

    .home-indicator {
      position: absolute;
      bottom: 18px;
      left: 50%;
      transform: translateX(-50%);
      width: 110px;
      height: 4px;
      background: #171717;
      border-radius: 3px;
      opacity: 0.8;
      z-index: 25;
    }

    /* Direct Action Buttons under iPhone */
    .iphone-quick-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 4px;
    }
    .iphone-test-btn {
      padding: 6px 14px;
      font-size: 11px;
      font-weight: 500;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 9999px;
      color: #444444;
      transition: all 0.2s ease;
    }
    .iphone-test-btn:hover {
      background: #171717;
      color: #FFFFFF;
      border-color: #171717;
    }

    /* Product Content Column */
    .product-details {
      display: flex;
      flex-direction: column;
    }

    .product-meta-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
      flex-wrap: wrap;
    }

    .product-category-tag {
      font-size: 11px;
      color: var(--mineral);
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-family: var(--font-sans);
    }

    .product-title {
      font-size: 40px;
      font-weight: 500;
      letter-spacing: -0.02em;
      margin-bottom: 18px;
      line-height: 1.1;
    }

    /* Problem Box */
    .problem-box {
      background: #FAFAFA;
      border-left: 2px solid #171717;
      padding: 14px 18px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 14px;
    }
    .problem-label {
      font-size: 10px;
      color: #171717;
      font-weight: 700;
      letter-spacing: 0.12em;
      display: block;
      margin-bottom: 5px;
    }
    .problem-text {
      font-size: 13.5px;
      color: #333333;
      line-height: 1.55;
    }

    /* Job to Be Done Box */
    .jtbd-box {
      background: var(--surface);
      border-left: 2px solid var(--mineral);
      padding: 16px 20px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 28px;
    }
    .jtbd-label {
      font-size: 10px;
      color: var(--mineral);
      font-weight: 700;
      display: block;
      margin-bottom: 6px;
    }
    .jtbd-text {
      font-size: 15px;
      color: var(--fg);
      line-height: 1.6;
    }

    /* 3 Distinct Customer Benefits (1 per line) */
    .benefits-box {
      margin-bottom: 32px;
    }
    .benefits-heading {
      font-size: 11px;
      font-weight: 700;
      color: var(--fg);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .benefits-list-vertical {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .benefit-line-item {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      padding: 12px 16px;
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 12px;
      font-size: 13px;
      color: #333333;
      line-height: 1.5;
      transition: all 0.2s ease;
    }
    .benefit-line-item:hover {
      border-color: #B5B5B5;
      background: var(--surface-subtle);
    }
    .benefit-index-badge {
      font-size: 10px;
      font-weight: 700;
      color: var(--mineral);
      font-family: var(--font-sans);
      background: var(--surface);
      border: 1px solid var(--border);
      padding: 2px 7px;
      border-radius: 6px;
      shrink: 0;
    }

    /* Actions Bar */
    .product-action-bar {
      display: flex;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
      padding-top: 20px;
      border-top: 1px solid var(--border);
    }

    .site-url-link {
      font-size: 12px;
      color: var(--muted);
      font-family: var(--font-sans);
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 4px;
      transition: color 0.2s ease;
    }
    .site-url-link:hover {
      color: var(--fg);
      text-decoration: underline;
    }

    /* Commitments & Ethics */
    section.commitment-section {
      padding: 120px 0;
      background: var(--surface);
    }

    .commitments-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
    }

    .commitment-card {
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px;
    }
    .commitment-card h3 {
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 12px;
    }
    .commitment-card p {
      font-size: 13px;
      color: var(--muted);
      line-height: 1.6;
    }

    /* Journal & Research */
    section.journal-section {
      padding: 120px 0;
      background: #FFFFFF;
    }

    .articles-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 32px;
    }

    .article-card {
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px;
      background: #FFFFFF;
      transition: all 0.2s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .article-card:hover {
      border-color: #B5B5B5;
      transform: translateY(-2px);
    }
    .article-ref {
      font-size: 11px;
      color: var(--mineral);
      font-weight: 600;
      margin-bottom: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .article-card h3 {
      font-size: 20px;
      font-weight: 500;
      line-height: 1.3;
      margin-bottom: 12px;
    }
    .article-card p {
      font-size: 13px;
      color: var(--muted);
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .article-footer {
      font-size: 11px;
      color: var(--fg);
      font-weight: 500;
    }

    /* Contact */
    section.contact-section {
      padding: 120px 0;
      background: var(--surface);
    }

    .contact-box {
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 56px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 56px;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .form-group input, .form-group textarea {
      width: 100%;
      padding: 14px 18px;
      border: 1px solid var(--border);
      border-radius: 10px;
      font-family: inherit;
      font-size: 13px;
      outline: none;
      transition: border-color 0.2s ease;
      background: #FFFFFF;
    }
    .form-group input:focus, .form-group textarea:focus {
      border-color: var(--fg);
    }

    /* Footer */
    footer.site-footer {
      padding: 80px 0 36px;
      background: #FFFFFF;
      border-top: 1px solid var(--border);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 48px;
      margin-bottom: 50px;
    }

    .footer-brand p {
      font-size: 14px;
      color: var(--muted);
      max-width: 340px;
      margin-top: 12px;
      line-height: 1.6;
    }

    .footer-col h5 {
      font-size: 11px;
      font-weight: 600;
      color: var(--fg);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 18px;
    }

    .footer-col ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .footer-col ul a {
      font-size: 13px;
      color: var(--muted);
      transition: color 0.2s ease;
    }
    .footer-col ul a:hover {
      color: var(--fg);
    }

    .footer-bottom {
      padding-top: 28px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 12px;
      color: var(--muted);
    }

    .discreet-footer-link {
      color: #999999;
      font-size: 11px;
      font-family: var(--font-sans);
      transition: color 0.2s ease;
      text-decoration: none;
    }
    .discreet-footer-link:hover {
      color: #171717;
      text-decoration: underline;
    }

    /* PURE DIRECT IFRAME MODAL (NO SIDE-MENU!) */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(8px);
      z-index: 500;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .modal-backdrop.active {
      display: flex;
    }

    .pure-iframe-modal-window {
      background: #FFFFFF;
      border-radius: 20px;
      width: 100%;
      max-width: 960px;
      height: 85vh;
      max-height: 850px;
      overflow: hidden;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.25);
      display: flex;
      flex-direction: column;
      border: 1px solid var(--border);
      animation: modal-slide 0.25s ease-out;
    }

    @keyframes modal-slide {
      from { transform: translateY(16px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .pure-modal-topbar {
      height: 52px;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 20px;
      background: #FAFAFA;
    }

    .pure-modal-url-tag {
      font-size: 12px;
      font-family: monospace;
      color: #555555;
      background: #FFFFFF;
      border: 1px solid var(--border);
      padding: 4px 10px;
      border-radius: 6px;
    }

    .pure-modal-iframe {
      flex: 1;
      width: 100%;
      border: 0;
      background: #FFFFFF;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .product-grid, .product-row.reverse .product-grid { grid-template-columns: 1fr; }
      .product-row.reverse .iphone-showcase { order: 0; }
      .product-row.reverse .product-details { order: 1; }
      .iphone-showcase { margin-bottom: 30px; }
      .disciplines-grid { grid-template-columns: repeat(2, 1fr); }
      .methodology-steps { grid-template-columns: repeat(2, 1fr); }
      .metrics-grid { grid-template-columns: repeat(2, 1fr); }
      .pillars-grid { grid-template-columns: 1fr; }
      .contact-box { grid-template-columns: 1fr; }
      .footer-grid { grid-template-columns: 1fr 1fr; }
    }

    @media (max-width: 640px) {
      .disciplines-grid { grid-template-columns: 1fr; }
      .methodology-steps { grid-template-columns: 1fr; }
      .metrics-grid { grid-template-columns: 1fr; }
      .articles-grid { grid-template-columns: 1fr; }
      .commitments-grid { grid-template-columns: 1fr; }
      .product-row { padding: 24px; }
      nav.main-nav { display: none; }
    }
  </style>
</head>
<body>

  <!-- ==========================================================================
       SECTION 01 — HEADER (RESTORED ORIGINAL LOGO)
       ========================================================================== -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="#" class="brand-logo" aria-label="DYAD Venture Studio">
        <span class="brand-wordmark">DYAD</span>
        <span class="brand-dot"></span>
        <span class="brand-studio-label">Studio</span>
      </a>

      <nav class="main-nav" aria-label="Navigation principale">
        <a href="#studio">Le Studio</a>
        <a href="#methodologie">Méthodologie</a>
        <a href="#expertises">Disciplines & Science</a>
        <a href="#produits">
          Sites Disponibles
          <span class="nav-pill">4 actifs</span>
        </a>
        <a href="#recherche">Recherche</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="header-actions">
        <a href="#produits" class="btn btn-primary" style="padding: 9px 18px; font-size: 12px;">
          Voir les sites dispo ↓
        </a>
      </div>
    </div>
  </header>

  <!-- ==========================================================================
       SECTION 02 — HERO
       ========================================================================== -->
  <section class="hero-section">
    <div class="container">
      <span class="mono hero-eyebrow">STUDIO D'INTELLIGENCE RELATIONNELLE & LOGICIELLE</span>
      
      <h1 class="hero-title">
        Comprendre l'humain.<br>
        <span class="font-editorial">Transformer les relations.</span>
      </h1>

      <p class="hero-lead">
        DYAD est un venture studio international qui transforme les avancées scientifiques en psychologie, 
        neurosciences, sexologie et sociologie en produits numériques d'exception. Nous concevons, opérons et développons 
        des logiciels autonomes dédiés à la dynamique humaine.
      </p>

      <div class="hero-actions">
        <a href="#produits" class="btn btn-primary">
          <span>Explorer les 4 sites disponibles</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M7 17l9.2-9.2M17 17V7H7"/>
          </svg>
        </a>
        <a href="#studio" class="btn btn-secondary">
          Notre thèse d'investissement
        </a>
      </div>

      <!-- Interactive Dyadic Resonance Canvas -->
      <div class="resonance-container" id="resonanceWrapper">
        <canvas id="resonanceCanvas"></canvas>
        <div class="resonance-caption mono">
          ● RÉSONANCE DYADIQUE INTERACTIVE — DÉPLACEZ LE CURSEUR
        </div>
      </div>

      <!-- Metrics Bar -->
      <div class="metrics-grid">
        <div class="metric-item">
          <h4>4</h4>
          <p>Produits en exploitation</p>
        </div>
        <div class="metric-item">
          <h4>94.2%</h4>
          <p>Adhésion clinique</p>
        </div>
        <div class="metric-item">
          <h4>180K+</h4>
          <p>Interactions modélisées</p>
        </div>
        <div class="metric-item">
          <h4>100%</h4>
          <p>Fondé sur la recherche</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 03 — STUDIO THESIS
       ========================================================================== -->
  <section class="studio-section divider" id="studio">
    <div class="container">
      <span class="mono section-eyebrow">01 / THÈSE DU STUDIO</span>
      <h2 class="section-heading">
        Un venture studio. Ni une agence, ni une application de rencontre.
      </h2>
      <p class="section-desc">
        DYAD comble le fossé historique entre la production académique de pointe et l'industrie du logiciel grand public. 
        Nous bâtissons des entreprises logicielles indépendantes qui abordent les relations comme un domaine d'ingénierie et de science.
      </p>

      <div class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-num mono">PILIER 01</div>
          <h3>Rigueur Scientifique</h3>
          <p>
            Chaque produit part d'un corpus clinique validé (John Gottman, Arthur Aron, Helen Fisher, John Bancroft, Eva Illouz). 
            Zéro pseudoscience, zéro simplification fallacieuse.
          </p>
        </div>
        <div class="pillar-card">
          <div class="pillar-num mono">PILIER 02</div>
          <h3>Design Sensoriel & Éthique</h3>
          <p>
            Nous créons des interfaces calmes, intemporelles et respectueuses de l'attention. 
            Aucun algorithme de captation compulsive ou dark pattern n'est toléré dans nos architectures.
          </p>
        </div>
        <div class="pillar-card">
          <div class="pillar-num mono">PILIER 03</div>
          <h3>Pérennité des Actifs</h3>
          <p>
            Chaque produit du studio est conçu pour atteindre une rentabilité opérationnelle autonome avec 
            des modèles d'abonnement clairs et une forte rétention organique.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 04 — METHODOLOGY
       ========================================================================== -->
  <section class="methodology-section divider" id="methodologie">
    <div class="container">
      <span class="mono section-eyebrow">02 / NOTRE PROCESSUS</span>
      <h2 class="section-heading">Du laboratoire de recherche au produit mondial.</h2>
      <p class="section-desc">
        Notre méthodologie propriétaire structure le passage d'une hypothèse scientifique à un actif logiciel autonome et monétisé.
      </p>

      <div class="methodology-steps">
        <div class="step-card">
          <div>
            <div class="step-header">
              <span class="step-index mono">ÉTAPE 01</span>
              <span class="mono" style="color: var(--muted);">RECHERCHE</span>
            </div>
            <h3>Identification & Synthèse</h3>
            <p>Cartographie de la littérature scientifique et extraction des modèles empiriques transposables au numérique.</p>
          </div>
          <div class="step-footer mono">MÉTA-ANALYSES CLINIQUES</div>
        </div>

        <div class="step-card">
          <div>
            <div class="step-header">
              <span class="step-index mono">ÉTAPE 02</span>
              <span class="mono" style="color: var(--muted);">MODÉLISATION</span>
            </div>
            <h3>Traduction Algorithmique</h3>
            <p>Transformation des théories relationnelles en arbres de décision, graphes d'interaction et protocoles d'intervention.</p>
          </div>
          <div class="step-footer mono">ALGORITHMES DÉCISIONNELS</div>
        </div>

        <div class="step-card">
          <div>
            <div class="step-header">
              <span class="step-index mono">ÉTAPE 03</span>
              <span class="mono" style="color: var(--muted);">DESIGN</span>
            </div>
            <h3>Prototypage & Expérience</h3>
            <p>Conception d'interfaces minimalistes suisses centrées sur la clarté cognitive et la réduction de l'anxiété.</p>
          </div>
          <div class="step-footer mono">UI SUISSE & MOCKUP 390x844</div>
        </div>

        <div class="step-card">
          <div>
            <div class="step-header">
              <span class="step-index mono">ÉTAPE 04</span>
              <span class="mono" style="color: var(--muted);">VENTURE</span>
            </div>
            <h3>Déploiement Autonome</h3>
            <p>Lancement de la filiale avec sa propre gouvernance, infrastructure cloud et équipe produit dédiée.</p>
          </div>
          <div class="step-footer mono">ENTREPRISE INDÉPENDANTE</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 05 — EXPERTISE (FULL CORPUS: PSYCHO, NEURO, SEXOLOGY, SOCIOLOGY...)
       ========================================================================== -->
  <section class="expertise-section divider" id="expertises">
    <div class="container">
      <span class="mono section-eyebrow">03 / NOS EXPERTISES & DISCIPLINES SCIENTIFIQUES</span>
      <h2 class="section-heading">Une approche multidisciplinaire de l'humain.</h2>
      <p class="section-desc">
        Pour comprendre la complexité des liens affectifs et sociaux, aucune discipline isolée ne suffit. 
        DYAD croise les sciences exactes, biomédicales et humaines tout en explicitant la nature épistémique de chaque savoir.
      </p>

      <div class="disciplines-grid" id="theoriesContainer">
        <!-- Rendered dynamically from theoriesData -->
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 06 — SITES & PRODUITS DISPONIBLES (AUTHENTIC SCREENSHOTS & IFRAME)
       ========================================================================== -->
  <section class="products-section divider" id="produits">
    <div class="container">
      
      <div class="products-header-bar">
        <div>
          <span class="mono section-eyebrow">04 / PORTFOLIO ACTIF — DISPONIBLES EN LIGNE</span>
          <h2 class="section-heading" style="margin-bottom: 8px;">
            Nos produits numériques en exploitation.
          </h2>
          <p style="color: var(--muted); font-size: 15px; max-width: 650px;">
            Chaque produit DYAD est une entreprise logicielle indépendante, accessible au public ou aux praticiens, bâtie sur un corpus académique rigoureux.
          </p>
        </div>

        <div class="products-filter-pills">
          <button class="filter-pill active" onclick="filterProducts('all', this)">Tous</button>
          <button class="filter-pill" onclick="filterProducts('couple', this)">Couple</button>
          <button class="filter-pill" onclick="filterProducts('attachement', this)">Attachement</button>
          <button class="filter-pill" onclick="filterProducts('conversation', this)">Conversation</button>
          <button class="filter-pill" onclick="filterProducts('social', this)">Social</button>
        </div>
      </div>

      <!-- Container with Alternating Left / Right Cards -->
      <div id="productsCardsContainer">
        <!-- Rendered dynamically from productsData -->
      </div>

    </div>
  </section>

  <!-- ==========================================================================
       SECTION 07 — ENGAGEMENT SCIENTIFIQUE & ÉTHIQUE
       ========================================================================== -->
  <section class="commitment-section divider">
    <div class="container">
      <span class="mono section-eyebrow">05 / ÉTHIQUE & SOUVERAINETÉ</span>
      <h2 class="section-heading">Une charte intransigeante sur la donnée intime.</h2>
      <p class="section-desc">
        La confiance est la condition d'existence de DYAD. Nos modèles refusent catégoriquement la logique d'exploitation publicitaire.
      </p>

      <div class="commitments-grid">
        <div class="commitment-card">
          <h3>Chiffrement de Bout en Bout</h3>
          <p>Toutes les données issues des protocoles de couple et des questionnaires de vulnérabilité sont chiffrées sans accès administrateur.</p>
        </div>
        <div class="commitment-card">
          <h3>Zéro Modèle Publicitaire</h3>
          <p>Nos produits sont exclusivement financés par l'abonnement direct de nos utilisateurs. Aucune donnée n'est cédée ou vendue.</p>
        </div>
        <div class="commitment-card">
          <h3>Comité Scientifique Indépendant</h3>
          <p>Chaque nouvelle version de nos algorithmes est soumise à la relecture critique de cliniciens et sociologues indépendants.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 08 — JOURNAL & RECHERCHE
       ========================================================================== -->
  <section class="journal-section divider" id="recherche">
    <div class="container">
      <span class="mono section-eyebrow">06 / PUBLICATIONS DU STUDIO</span>
      <h2 class="section-heading">Le journal de recherche de DYAD.</h2>
      <p class="section-desc">
        Notes méthodologiques, synthèses de littérature et analyses critiques des mutations relationnelles contemporaines.
      </p>

      <div class="articles-grid">
        <article class="article-card">
          <div>
            <div class="article-ref mono">MÉTA-ANALYSE · PSYCHOLOGIE CONJUGALE</div>
            <h3>Le ratio 5:1 de Gottman à l'épreuve des interactions asynchrones</h3>
            <p>Comment transposer la balance des interactions positives et négatives théorisée par John Gottman dans les messageries instantanées des couples contemporains.</p>
          </div>
          <div class="article-footer mono">DR. CLARA MERCIER · FÉVRIER 2026</div>
        </article>

        <article class="article-card">
          <div>
            <div class="article-ref mono">SOCIOLOGIE · CAPITALISME ÉMOTIONNEL</div>
            <h3>Sortir des boucles d'anxiété de choix dans les applications de rencontre</h3>
            <p>Analyse sociologique des travaux d'Eva Illouz sur l'abondance trompeuse et la genèse de l'inappétence affective moderne.</p>
          </div>
          <div class="article-footer mono">MARC DE COURCELLES · JANVIER 2026</div>
        </article>

        <article class="article-card">
          <div>
            <div class="article-ref mono">NEUROSCIENCES AFFECTIVES</div>
            <h3>La neurobiologie de la vulnérabilité dans la création du lien amoureux</h3>
            <p>Réexamen du protocole des 36 questions d'Arthur Aron à la lumière de l'imagerie par résonance magnétique fonctionnelle.</p>
          </div>
          <div class="article-footer mono">DR. SÉBASTIEN VANEK · DÉCEMBRE 2025</div>
        </article>

        <article class="article-card">
          <div>
            <div class="article-ref mono">ANTHROPOLOGIE COMPORTEMENTALE</div>
            <h3>Éthique du décodage social à l'ère de l'attention fragmentée</h3>
            <p>Pourquoi l'authenticité et le respect inconditionnel du consentement constituent la seule stratégie relationnelle viable sur le long terme.</p>
          </div>
          <div class="article-footer mono">ÉLÉONORE BLANCHARD · NOVEMBRE 2025</div>
        </article>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 09 — CONTACT & CANDIDATURE
       ========================================================================== -->
  <section class="contact-section divider" id="contact">
    <div class="container">
      <div class="contact-box">
        <div>
          <span class="mono section-eyebrow">07 / CONTACT & RECHERCHE</span>
          <h2 class="section-heading" style="font-size: 36px; margin-bottom: 20px;">
            Engager le dialogue avec le studio.
          </h2>
          <p style="color: var(--muted); font-size: 15px; line-height: 1.6; margin-bottom: 30px;">
            Que vous soyez chercheur en sciences cognitives, clinicien, fondateur de produit ou investisseur institutionnel, 
            nous étudions chaque échange avec la plus haute attention.
          </p>

          <div style="font-size: 13px; color: var(--fg); display: flex; flex-direction: column; gap: 8px;">
            <div><strong>Siège :</strong> 28 Rue de la Paix, 75002 Paris — France</div>
            <div><strong>Antennes :</strong> Genève · New York</div>
            <div><strong>Email :</strong> studio@dyad.studio</div>
          </div>
        </div>

        <form class="contact-form" onsubmit="event.preventDefault(); alert('Message transmis au bureau de direction DYAD.'); this.reset();">
          <div class="form-group">
            <input type="text" placeholder="Votre nom et prénom" required>
          </div>
          <div class="form-group">
            <input type="email" placeholder="Adresse email professionnelle" required>
          </div>
          <div class="form-group">
            <input type="text" placeholder="Organisation ou affiliation académique">
          </div>
          <div class="form-group">
            <textarea rows="4" placeholder="Nature de votre échange (recherche, partenariat, investissement, etc.)" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="align-self: flex-start;">
            Envoyer votre demande
          </button>
        </form>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 10 — FOOTER WITH VERY DISCREET STUDIO LINK
       ========================================================================== -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="#" class="brand-logo" style="margin-bottom: 8px;">
            <span class="brand-wordmark">DYAD</span>
            <span class="brand-dot"></span>
            <span class="brand-studio-label">Studio</span>
          </a>
          <p>
            Venture studio international dédié à la science des relations humaines.
            Comprendre l'humain. Transformer les relations.
          </p>
        </div>

        <div class="footer-col">
          <h5>Portfolio</h5>
          <ul id="footerPortfolioLinks">
            <!-- Dynamically populated from products -->
          </ul>
        </div>

        <div class="footer-col">
          <h5>Le Studio</h5>
          <ul>
            <li><a href="#studio">Notre Thèse</a></li>
            <li><a href="#methodologie">Méthodologie</a></li>
            <li><a href="#expertises">Disciplines & Science</a></li>
            <li><a href="#recherche">Journal & Recherche</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Gouvernance</h5>
          <ul>
            <li><a href="javascript:void(0)" onclick="alert('Charte éthique et conformité RGPD DYAD validées.')">Charte Éthique</a></li>
            <li><a href="javascript:void(0)" onclick="alert('Mentions légales : DYAD Studio SAS — Paris.')">Mentions Légales</a></li>
            <li><a href="javascript:void(0)" onclick="alert('Politique de confidentialité conforme RGPD / CCPA.')">Confidentialité</a></li>
            <!-- DISCREET LINK TO BACK-OFFICE IN FOOTER -->
            <li><a href="studio.html" class="discreet-footer-link">Studio</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div>
          © 2026 DYAD Venture Studio. Tous droits réservés. Design Suisse Minimaliste.
        </div>
        <div style="display: flex; align-items: center; gap: 14px;">
          <span>Paris · Genève · New York</span>
          <span>·</span>
          <a href="studio.html" class="discreet-footer-link" title="Studio">Studio</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- ==========================================================================
       PURE DIRECT IFRAME MODAL (NO SIDE-MENU!)
       ========================================================================== -->
  <div class="modal-backdrop" id="pureIframeModal" onclick="if(event.target===this) closePureIframeModal()">
    <div class="pure-iframe-modal-window">
      <div class="pure-modal-topbar">
        <div style="display: flex; align-items: center; gap: 10px;">
          <strong style="font-size: 14px;" id="pureModalTitle">Aperçu du Produit</strong>
          <span class="pure-modal-url-tag" id="pureModalUrl">https://...</span>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <a href="#" id="pureModalExternalBtn" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="padding: 6px 14px; font-size: 11px;">
            Ouvrir dans un onglet ↗
          </a>
          <button onclick="closePureIframeModal()" style="font-size: 20px; color: var(--muted); padding: 4px 8px; line-height: 1;">✕</button>
        </div>
      </div>
      <iframe id="pureModalIframe" class="pure-modal-iframe" src="about:blank" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>
    </div>
  </div>

  <!-- ==========================================================================
       SCRIPTS : INTERACTIONS, DYADIC RESONANCE & SCREENSHOT / IFRAME TOGGLE
       ========================================================================== -->
  <script>
    const DEFAULT_PRODUCTS = ${JSON.stringify(productsData, null, 2)};
    const DEFAULT_THEORIES = ${JSON.stringify(theoriesData, null, 2)};

    const DEFAULT_PROBLEMS = {
      'couple-moderne': "L'accumulation silencieuse de reproches et le décalage d'attentes non formulées qui créent une charge mentale affective et usent le couple au quotidien.",
      'relatio': "La répétition inconsciente de schémas d'attachement anxieux ou évitants qui sabotent les relations et entretiennent une insécurité affective.",
      'deeptalk': "L'érosion de l'intimité causée par des échanges réduits à la simple intendance logistique et la difficulté d'engager des conversations vulnérables et authentiques.",
      'wingmate': "L'anxiété d'approche lors des premières rencontres et le recours contre-productif à des scripts de séduction artificiels qui détruisent la confiance réciproque."
    };

    const dyadProducts = JSON.parse(localStorage.getItem('dyad_studio_products') || 'null') || DEFAULT_PRODUCTS;
    dyadProducts.forEach(p => {
      if (!p.problem && DEFAULT_PROBLEMS[p.slug]) {
        p.problem = DEFAULT_PROBLEMS[p.slug];
      }
    });
    const dyadTheories = JSON.parse(localStorage.getItem('dyad_studio_theories') || 'null') || DEFAULT_THEORIES;

    // Render Front Products with Left / Right Alternation & Authentic Screenshots
    function renderFrontProducts() {
      const container = document.getElementById('productsCardsContainer');
      const footerUl = document.getElementById('footerPortfolioLinks');
      if (!container) return;

      container.innerHTML = '';
      if (footerUl) footerUl.innerHTML = '';

      let visibleIndex = 0;
      dyadProducts.forEach((prod) => {
        if (footerUl) {
          footerUl.innerHTML += \`
            <li>
              <a href="\${prod.url}" target="_blank" rel="noopener">
                \${prod.name} ↗
              </a>
            </li>
          \`;
        }

        if (prod.status === 'draft') return; // Only published are visible on public landing

        // Alternation: even index gets "reverse" (Phone on Right, Content on Left)
        const isReverse = (visibleIndex % 2 === 1);
        visibleIndex++;

        // Render each customer benefit on its own line
        const benefits = prod.customer_benefits || [prod.customer_benefit_1, prod.customer_benefit_2, prod.customer_benefit_3].filter(Boolean);
        const benefitsHtml = benefits.map((b, idx) => \`
          <li class="benefit-line-item">
            <span class="benefit-index-badge mono">0\${idx+1}</span>
            <span class="benefit-text">\${b}</span>
          </li>
        \`).join('');

        const screenshotSrc = prod.screenshot_url || ('https://s0.wp.com/mshots/v1/' + encodeURIComponent(prod.url) + '?w=420');

        const rowHtml = \`
          <article class="product-row \${isReverse ? 'reverse' : ''}" data-category="\${prod.slug.includes('couple') ? 'couple' : (prod.slug.includes('relatio') ? 'attachement' : (prod.slug.includes('deeptalk') ? 'conversation' : 'social'))}" id="card-\${prod.id}">
            <div class="product-grid">
              
              <!-- iPhone Realistic Mockup with Authentic Screenshot Image & Iframe Switcher -->
              <div class="iphone-showcase">
                <div class="iphone-case">
                  <div class="dynamic-island"><div class="camera-dot"></div></div>
                  
                  <div class="iphone-screen" id="screen-container-\${prod.id}">
                    <!-- Static High-Res SVG/WebP Screenshot by Default -->
                    <img 
                      src="\${screenshotSrc}" 
                      alt="Capture de \${prod.name}" 
                      class="iphone-screenshot-img" 
                      id="img-\${prod.id}"
                      onerror="this.src='./public/screenshots/\${prod.slug}.svg'"
                    >

                    <!-- Embedded Live Iframe (loaded on demand) -->
                    <iframe 
                      src="about:blank" 
                      data-src="\${prod.url}" 
                      class="iphone-iframe-embed" 
                      id="iframe-\${prod.id}"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    ></iframe>

                    <div class="iphone-glare"></div>
                  </div>

                  <div class="home-indicator"></div>
                </div>

                <!-- Direct Action Buttons under Phone (Test in Iframe or Open) -->
                <div class="iphone-quick-actions">
                  <button 
                    class="iphone-test-btn" 
                    id="btn-toggle-\${prod.id}"
                    onclick="toggleInPhoneIframe('\${prod.id}', '\${prod.url}')"
                  >
                    ▶ Tester en direct (iframe)
                  </button>
                  <button 
                    class="iphone-test-btn" 
                    onclick="openPureIframeModal('\${prod.name}', '\${prod.url}')"
                  >
                    Plein écran ↗
                  </button>
                </div>
              </div>

              <!-- Product Details -->
              <div class="product-details">
                <div class="product-meta-row">
                  <span class="badge-live">
                    <span class="badge-live-dot"></span>
                    Disponible en ligne · \${prod.version || 'v2.0'}
                  </span>
                  <span class="product-category-tag">\${prod.category}</span>
                </div>

                <h3 class="product-title">\${prod.name}</h3>

                <!-- Problème à Résoudre Box -->
                <div class="problem-box">
                  <span class="mono problem-label">PROBLÈME À RÉSOUDRE</span>
                  <p class="problem-text">\${prod.problem || DEFAULT_PROBLEMS[prod.slug] || "Friction relationnelle identifiée et modélisée par le studio."}</p>
                </div>

                <!-- Job to Be Done Box -->
                <div class="jtbd-box">
                  <span class="mono jtbd-label">JOB TO BE DONE</span>
                  <p class="jtbd-text">\${prod.jtbd || prod.job_to_be_done}</p>
                </div>

                <!-- 3 Distinct Customer Benefits (1 per line) -->
                <div class="benefits-box">
                  <div class="benefits-heading mono">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>3 Bénéfices Clients Fondamentaux</span>
                  </div>
                  <ul class="benefits-list-vertical">
                    \${benefitsHtml}
                  </ul>
                </div>

                <!-- Actions Bar -->
                <div class="product-action-bar">
                  <a href="\${prod.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    <span>Visiter le site officiel</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
                    </svg>
                  </a>

                  <button class="btn btn-secondary" onclick="openPureIframeModal('\${prod.name}', '\${prod.url}')">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                      <line x1="8" y1="21" x2="16" y2="21"></line>
                      <line x1="12" y1="17" x2="12" y2="21"></line>
                    </svg>
                    <span>Tester en iframe</span>
                  </button>

                  <a href="\${prod.url}" target="_blank" rel="noopener noreferrer" class="site-url-link">
                    <span>\${prod.url.replace('https://', '')} ↗</span>
                  </a>
                </div>
              </div>

            </div>
          </article>
        \`;
        container.innerHTML += rowHtml;
      });
    }

    // Toggle live iframe inside iPhone chassis directly
    function toggleInPhoneIframe(id, url) {
      const img = document.getElementById('img-' + id);
      const iframe = document.getElementById('iframe-' + id);
      const btn = document.getElementById('btn-toggle-' + id);

      if (!iframe || !img || !btn) return;

      if (iframe.style.display === 'block') {
        // Return to screenshot
        iframe.style.display = 'none';
        img.style.display = 'block';
        btn.textContent = '▶ Tester en direct (iframe)';
        btn.style.background = 'var(--surface)';
        btn.style.color = '#444444';
      } else {
        // Load and show live iframe
        if (iframe.src === 'about:blank' || !iframe.src) {
          iframe.src = url;
        }
        img.style.display = 'none';
        iframe.style.display = 'block';
        btn.textContent = '■ Revenir à l’image';
        btn.style.background = '#171717';
        btn.style.color = '#FFFFFF';
      }
    }

    // Pure Iframe Modal (No side menu!)
    function openPureIframeModal(title, url) {
      document.getElementById('pureModalTitle').textContent = title;
      document.getElementById('pureModalUrl').textContent = url;
      document.getElementById('pureModalExternalBtn').href = url;
      
      const iframe = document.getElementById('pureModalIframe');
      iframe.src = url;

      document.getElementById('pureIframeModal').classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closePureIframeModal() {
      document.getElementById('pureIframeModal').classList.remove('active');
      const iframe = document.getElementById('pureModalIframe');
      iframe.src = 'about:blank';
      document.body.style.overflow = '';
    }

    // Render Front Theories (Full 8 disciplines incl. Sexology, Psychology, Neurosciences...)
    function renderFrontTheories() {
      const container = document.getElementById('theoriesContainer');
      if (!container) return;

      container.innerHTML = '';
      dyadTheories.forEach(th => {
        container.innerHTML += \`
          <div class="discipline-card">
            <div>
              <span class="discipline-badge">\${th.epistemicStatus || 'Corpus Scientifique'}</span>
              <h3>\${th.name}</h3>
              <p>\${th.description}</p>
            </div>
            <div class="discipline-footer">
              <span class="discipline-author">\${th.author}</span>
              <span class="discipline-focus">\${th.focus || ''}</span>
            </div>
          </div>
        \`;
      });
    }

    // Filter products
    function filterProducts(category, btn) {
      document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');

      const rows = document.querySelectorAll('.product-row');
      rows.forEach(row => {
        if (category === 'all' || row.dataset.category === category) {
          row.style.display = 'block';
        } else {
          row.style.display = 'none';
        }
      });
    }

    // Dyadic Resonance Canvas
    const canvas = document.getElementById('resonanceCanvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      let width, height;
      let mouseX = 0, mouseY = 0;
      let targetX = 0, targetY = 0;
      let p1 = { x: 0, y: 0, vx: 0, vy: 0 };
      let p2 = { x: 0, y: 0, vx: 0, vy: 0 };

      function resize() {
        const rect = canvas.getBoundingClientRect();
        width = canvas.width = rect.width * window.devicePixelRatio;
        height = canvas.height = rect.height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        p1.x = rect.width * 0.35;
        p1.y = rect.height * 0.5;
        p2.x = rect.width * 0.65;
        p2.y = rect.height * 0.5;
        targetX = rect.width * 0.5;
        targetY = rect.height * 0.5;
      }
      window.addEventListener('resize', resize);
      resize();

      const container = document.getElementById('resonanceWrapper');
      container.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
        targetX = mouseX;
        targetY = mouseY;
      });

      let time = 0;
      function animate() {
        time += 0.02;
        const rect = canvas.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;

        ctx.clearRect(0, 0, w, h);

        const attraction = 0.03;
        const friction = 0.88;

        const center1X = w * 0.38 + Math.sin(time * 0.8) * 40;
        const center1Y = h * 0.5 + Math.cos(time * 0.7) * 20;
        const center2X = w * 0.62 + Math.cos(time * 0.9) * 40;
        const center2Y = h * 0.5 + Math.sin(time * 0.6) * 20;

        p1.vx += (center1X + (targetX - center1X) * 0.4 - p1.x) * attraction;
        p1.vy += (center1Y + (targetY - center1Y) * 0.4 - p1.y) * attraction;
        p2.vx += (center2X + (targetX - center2X) * 0.4 - p2.x) * attraction;
        p2.vy += (center2Y + (targetY - center2Y) * 0.4 - p2.y) * attraction;

        p1.vx *= friction; p1.vy *= friction;
        p2.vx *= friction; p2.vy *= friction;
        p1.x += p1.vx; p1.y += p1.vy;
        p2.x += p2.vx; p2.y += p2.vy;

        ctx.strokeStyle = '#EAEAEA';
        ctx.lineWidth = 1;
        for (let i = 0; i < 7; i++) {
          ctx.beginPath();
          const offset = (i - 3) * 16;
          ctx.moveTo(p1.x, p1.y + offset);
          const cx = (p1.x + p2.x) / 2;
          const cy = (p1.y + p2.y) / 2 + Math.sin(time * 2 + i) * 24;
          ctx.quadraticCurveTo(cx, cy, p2.x, p2.y + offset);
          ctx.stroke();
        }

        ctx.strokeStyle = '#B6A18A';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        ctx.fillStyle = '#171717';
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#B6A18A';
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, 6, 0, Math.PI * 2);
        ctx.fill();

        requestAnimationFrame(animate);
      }
      animate();
    }

    // Initial render
    renderFrontProducts();
    renderFrontTheories();
  </script>
</body>
</html>
`;

// Write to files
fs.writeFileSync(path.join(projectRoot, 'index.html'), indexHtmlContent, 'utf8');
fs.writeFileSync(path.join(projectRoot, 'public/index.html'), indexHtmlContent, 'utf8');

console.log('Successfully updated index.html with authentic screenshots, in-phone iframe switcher, and pure iframe modal!');
