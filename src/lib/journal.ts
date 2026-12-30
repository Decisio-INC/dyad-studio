import { JournalArticle } from '@/types/database';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-001',
    slug: 'modele-gottman-predictibilite-conjugale',
    title: 'La modélisation de la stabilité conjugale : 40 ans de données empiriques',
    subtitle: 'Comment les travaux longitudinaux de John Gottman et Robert Levenson permettent de quantifier les dynamiques de rupture avec 94 % de précision.',
    topic: 'Psychologie',
    excerpt: 'Loin des intuitions du sens commun, la longévité d’une relation dépend moins de l’absence de conflits que de la cinétique de réparation émotionnelle et du ratio interactions positives/négatives.',
    content: [
      'Pendant plus de quatre décennies, le laboratoire de recherche sur la famille de l’Université de Washington (affectueusement nommé le "Love Lab") a soumis des milliers de couples à des protocoles d’observation multimodaux : enregistrement synchronisé des micro-expressions faciales (codage FACS de Paul Ekman), monitoring physiologique continu (rythme cardiaque, conductance cutanée, débit sanguin périphérique) et analyse séquentielle des échanges verbaux.',
      'L’apport fondamental de ces travaux ne réside pas dans la constatation que les couples en difficulté se disputent, mais dans l’identification de marqueurs comportementaux précis. Les quatre attitudes corrosives — le mépris (contempt), la critique globale de la personnalité, la posture défensive et le repli hermétique (stonewalling) — constituent le signal précurseur le plus constant de l’entropie relationnelle.',
      'Plus remarquable encore pour la conception d’outils logiciels : Gottman a établi le principe mathématique du ratio 5:1. Lors d’une divergence, un couple stable génère au moins cinq interactions régulatrices positives pour chaque interaction négative. Dès que ce ratio descend en dessous de 0,8:1, la probabilité de séparation à court terme approche la certitude.',
      'Chez DYAD, nous traduisons ces matrices séquentielles en algorithmes d’auto-évaluation et en outils de désamorçage préventif, remplaçant les conseils abstraits par une métrologie rigoureuse de l’interaction.'
    ],
    reading_time_minutes: 6,
    published_at: '2025-10-14',
    author: 'Équipe de Recherche DYAD',
    academic_sources: [
      'Gottman, J. M., & Levenson, R. W. (2000). The timing of divorce: Predicting when a couple will divorce over a 14-year period. Journal of Marriage and Family, 62(3), 737-745.',
      'Levenson, R. W., & Gottman, J. M. (1983). Marital interaction: Physiological linkage and affective exchange. Journal of Personality and Social Psychology, 45(3), 587-597.'
    ]
  },
  {
    id: 'art-002',
    slug: 'protocoles-vulnerabilite-arthur-aron',
    title: 'L’ingénierie de la proximité interpersonnelle : le protocole d’Aron revisité',
    subtitle: 'La réciprocité auto-révélatrice progressive comme accélérateur mesurable de l’attachement et de l’intimité perçue.',
    topic: 'Relations',
    excerpt: 'L’étude princeps d’Arthur Aron en 1997 a démontré que l’intimité interpersonnelle n’est pas un accident mystique, mais le résultat direct d’une divulgation mutuelle d’informations vulnérables à gradient croissant.',
    content: [
      'En 1997, l’équipe du psychologue social Arthur Aron publie dans le Personality and Social Psychology Bulletin une expérience devenue canonique : "The Experimental Generation of Interpersonal Closeness". En exposant des inconnus à une série structurée de 36 questions divisées en trois niveaux de profondeur croissante, les chercheurs ont mesuré des niveaux d’affinité et de confiance mutuelle comparables à des relations entretenues depuis plusieurs mois.',
      'Le mécanisme psychologique sous-jacent repose sur la vulnérabilité réciproque et synchrone. Si l’un des partenaires s’expose trop brutalement sans réciprocité, cela engendre un réflexe d’inconfort et de retrait. En revanche, une escalade symétrique par paliers calibrés neutralise le système d’alarme de l’amygdale cérébrale et déclenche la libération d’ocytocine.',
      'Dans le cadre de nos applications interactives, nous concevons des interfaces guidées qui respectent cette cinétique temporelle, prévenant à la fois la superficialité chronique des messageries instantanées et l’intrusion anxiogène.'
    ],
    reading_time_minutes: 5,
    published_at: '2025-11-02',
    author: 'Direction Scientifique DYAD',
    academic_sources: [
      'Aron, A., Melinat, E., Aron, E. N., Vallone, R. D., & Bator, R. J. (1997). The experimental generation of interpersonal closeness: A procedure and some preliminary findings. Personality and Social Psychology Bulletin, 23(4), 363-377.',
      'Reis, H. T., & Shaver, P. (1988). Intimacy as an interpersonal process. Handbook of personal relationships, 24(3), 367-389.'
    ]
  },
  {
    id: 'art-003',
    slug: 'neurobiologie-desir-attachement-helen-fisher',
    title: 'Trois systèmes cérébraux distincts : désir, attirance et attachement',
    subtitle: 'Pourquoi la chimie du coup de foudre diffère fondamentalement de celle de l’engagement durable, et ce que cela implique pour les technologies relationnelles.',
    topic: 'Sexualité',
    excerpt: 'Les travaux d’imagerie par résonance magnétique fonctionnelle (IRMf) d’Helen Fisher ont mis en évidence trois réseaux neuronaux neurobiologiquement indépendants mais interconnectés régissant la reproduction humaine.',
    content: [
      'L’anthropologue biologique Helen Fisher a cartographié les circuits cérébraux de l’amour humain. Ses recherches en neuro-imagerie ont isolé trois sous-systèmes neuronaux régis par des neurotransmetteurs et hormones distincts :',
      '1. Le système de la libido / pulsion sexuelle, médié par les androgènes (testostérone), dont la fonction évolutive est de motiver la recherche de partenaires génétiques potentiels.',
      '2. Le système de l’attirance romantique sélective (l’engouement passionné), dominé par des pics de dopamine et de noradrénaline combinés à une chute de la sérotonine (expliquant le caractère obsessionnel et l’attention focalisée).',
      '3. Le système de l’attachement profond à long terme, orchestré par les neuropeptides ocytocine et vasopressine, permettant la cohésion du couple au-delà de la phase passionnelle aiguë.',
      'Comprendre que ces trois systèmes peuvent opérer de manière dissociée est un prérequis indispensable pour concevoir des produits numériques qui ne confondent pas l’excitation immédiate de l’algorithme avec la construction d’une sécurité affective durable.'
    ],
    reading_time_minutes: 7,
    published_at: '2025-11-28',
    author: 'Pôle Neurosciences & Éthologie',
    academic_sources: [
      'Fisher, H. E., Aron, A., & Brown, L. L. (2005). Romantic love: An fMRI study of a neural mechanism for mate choice. Journal of Comparative Neurology, 493(1), 58-62.',
      'Fisher, H. (1998). Lust, attraction, and attachment in mammalian reproduction. Human Nature, 9(1), 23-52.'
    ]
  },
  {
    id: 'art-004',
    slug: 'sociologie-du-choix-amoureux-eva-illouz',
    title: 'La consommation des sentiments : l’impact des marchés relationnels numériques',
    subtitle: 'Analyse sociologique de l’individualisme affectif, du paradoxe du choix et de la marchandisation du sentiment contemporain.',
    topic: 'Sociologie',
    excerpt: 'Dans la lignée des travaux de la sociologue Eva Illouz, l’avènement des plateformes de rencontre a transformé le sentiment amoureux en bien de consommation soumis aux lois de l’arbitrage rationnel et de l’obsolescence programmée.',
    content: [
      'Dans ses ouvrages pionniers (Consuming the Romantic Utopia, Cold Intimacies, Why Love Hurts), Eva Illouz analyse la manière dont le capitalisme tardif et la technologie numérique ont remodelé la sphère intime.',
      'En introduisant des interfaces de défilement infini et des filtres multi-critères, les applications généralistes ont créé un état de "sur-choix cognitif" où chaque interaction est implicitement dévaluée par le spectre de l’alternative supposée supérieure à un clic de distance.',
      'Cette dynamique engendre ce qu’Illouz qualifie de "désamour négatif" : une incapacité croissante à s’engager, nourrie par la peur panique du coût d’opportunité affectif.',
      'La vocation de DYAD est précisément de proposer un contre-modèle architectural : créer des outils qui restaurent la densité de l’attention, la responsabilisation bilatérale et la profondeur d’engagement.'
    ],
    reading_time_minutes: 8,
    published_at: '2025-12-10',
    author: 'Pôle Sociologie & Culture',
    academic_sources: [
      'Illouz, E. (2012). Why Love Hurts: A Sociological Explanation. Polity Press.',
      'Illouz, E. (2007). Cold Intimacies: The Making of Emotional Capitalism. Polity Press.'
    ]
  }
];
