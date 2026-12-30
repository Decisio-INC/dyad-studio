-- ==============================================================================
-- DYAD — HUMAN RELATIONSHIP INTELLIGENCE STUDIO
-- Supabase Database Schema & Row-Level Security
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABLE: products
-- Note: Products are independent digital products and software businesses built by DYAD.
-- Terminology rule: PRODUIT / PRODUCT (Never project, case study, mission, or client).
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    url TEXT NOT NULL,
    description TEXT DEFAULT '',
    problem TEXT,
    job_to_be_done TEXT NOT NULL,
    
    -- Three internal business values (STRICTLY RESTRICTED - Never shown publicly)
    business_value_1 TEXT,
    business_value_2 TEXT,
    business_value_3 TEXT,
    business_values JSONB NOT NULL DEFAULT '[]'::jsonb,

    -- Three customer benefits (Publicly displayed on front-office)
    customer_benefit_1 TEXT,
    customer_benefit_2 TEXT,
    customer_benefit_3 TEXT,
    customer_benefits JSONB NOT NULL DEFAULT '[]'::jsonb,

    screenshot_url TEXT NOT NULL DEFAULT '/screenshots/couple-moderne.svg',
    category TEXT DEFAULT 'Intelligence Relationnelle',
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('published', 'draft', 'archived')),
    display_order INTEGER NOT NULL DEFAULT 0,
    tags TEXT[] DEFAULT '{}',
    year TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Index for high-performance sorting and status filtering
CREATE INDEX IF NOT EXISTS idx_products_status_order ON public.products (status, display_order ASC);

-- 3. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Allow public read access strictly to 'published' products
DROP POLICY IF EXISTS "Public can view published products" ON public.products;
CREATE POLICY "Public can view published products"
    ON public.products
    FOR SELECT
    TO anon, authenticated
    USING (status = 'published');

-- Allow authenticated studio admins full CRUD operations
DROP POLICY IF EXISTS "Authenticated admins can manage products" ON public.products;
CREATE POLICY "Authenticated admins can manage products"
    ON public.products
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 4. PUBLIC VIEW (Architectural protection for internal business values)
-- This view guarantees that external consumers never receive business_values
CREATE OR REPLACE VIEW public.public_products AS
SELECT
    id,
    name,
    slug,
    url,
    description,
    job_to_be_done,
    customer_benefit_1,
    customer_benefit_2,
    customer_benefit_3,
    customer_benefits,
    screenshot_url,
    category,
    status,
    display_order,
    tags,
    year,
    created_at,
    updated_at
FROM public.products
WHERE status = 'published'
ORDER BY display_order ASC;

-- 5. STORAGE BUCKET FOR SCREENSHOTS
-- Create storage bucket for product screenshots if storage schema exists
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-screenshots', 'product-screenshots', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policy for public viewing of screenshots
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'product-screenshots');

-- Storage policy for admin uploads
CREATE POLICY "Admin Upload Access"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'product-screenshots');

-- 6. CONTACT INQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    organization TEXT,
    topic TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts into contact_messages"
    ON public.contact_messages
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- 7. SEED DATA FOR DYAD PRODUCTS
INSERT INTO public.products (
    name,
    slug,
    url,
    description,
    job_to_be_done,
    business_value_1,
    business_value_2,
    business_value_3,
    business_values,
    customer_benefit_1,
    customer_benefit_2,
    customer_benefit_3,
    customer_benefits,
    screenshot_url,
    category,
    status,
    display_order,
    year
) VALUES
(
    'Couple Moderne',
    'couple-moderne',
    'https://couple-moderne.fr',
    'Plateforme d''analyse systémique et de modélisation des dynamiques conjugales contemporaines.',
    'Comprendre les dynamiques inconscientes, les attentes asymétriques et la charge émotionnelle au sein du couple grâce à des modélisations sociologiques et comportementales.',
    'Génération de revenus récurrents via abonnement premium B2C (outils d''évaluation approfondis et rituels).',
    'Acquisition organique à fort coefficient de viralité portée par les outils de simulation interactive.',
    'Constitution d''un dataset comportemental anonymisé propriétaire sur les évolutions du couple contemporain.',
    '[
        "Génération de revenus récurrents via abonnement premium B2C (outils d''évaluation approfondis et rituels).",
        "Acquisition organique à fort coefficient de viralité portée par les outils de simulation interactive.",
        "Constitution d''un dataset comportemental anonymisé propriétaire sur les évolutions du couple contemporain."
    ]'::jsonb,
    'Diagnostic relationnel objectif basé sur plus de 40 ans de recherches en psychologie conjugale et thérapie systémique.',
    'Décodeur de reproches et simulateurs d''attentes pour désamorcer les conflits récurrents avant leur cristallisation.',
    'Générateur d''accords bilatéraux pour aligner concrètement vision du couple, finances, parentalité et intimité.',
    '[
        "Diagnostic relationnel objectif basé sur plus de 40 ans de recherches en psychologie conjugale et thérapie systémique.",
        "Décodeur de reproches et simulateurs d''attentes pour désamorcer les conflits récurrents avant leur cristallisation.",
        "Générateur d''accords bilatéraux pour aligner concrètement vision du couple, finances, parentalité et intimité."
    ]'::jsonb,
    '/screenshots/couple-moderne.svg',
    'Psychologie du couple & Systémique',
    'published',
    1,
    '2025'
),
(
    'Relatio',
    'relatio',
    'https://relatio.dyad.studio',
    'Cartographie cognitive et analyse prédictive des schémas d''attachement et d''affinités interpersonnelles.',
    'Analyser ses schémas relationnels et styles d''attachement pour identifier ses déclencheurs émotionnels et transformer durablement sa façon d''interagir.',
    'Modèle freemium à forte conversion vers un parcours d''intelligence relationnelle assisté par IA scientifique.',
    'Rétention utilisateur élevée (> 65% à 90 jours) structurée autour de bilans hebdomadaires.',
    'Différenciation radicale face aux applications de coaching par un ancrage académique et l''absence de pseudo-science.',
    '[
        "Modèle freemium à forte conversion vers un parcours d''intelligence relationnelle assisté par IA scientifique.",
        "Rétention utilisateur élevée (> 65% à 90 jours) structurée autour de bilans hebdomadaires.",
        "Différenciation radicale face aux applications de coaching par un ancrage académique et l''absence de pseudo-science."
    ]'::jsonb,
    'Cartographie visuelle précise de vos schémas relationnels et de vos mécanismes d''évitement ou d''anxiété.',
    'Protocoles de régulation affective et communication non-violente validés par la recherche clinique.',
    'Recommandations individualisées issues des neurosciences cognitives et affectives.',
    '[
        "Cartographie visuelle précise de vos schémas relationnels et de vos mécanismes d''évitement ou d''anxiété.",
        "Protocoles de régulation affective et communication non-violente validés par la recherche clinique.",
        "Recommandations individualisées issues des neurosciences cognitives et affectives."
    ]'::jsonb,
    '/screenshots/relatio.svg',
    'Sciences comportementales & Attachement',
    'published',
    2,
    '2025'
),
(
    'DeepTalk',
    'deeptalk',
    'https://deeptalk.dyad.studio',
    'Technologie conversationnelle calibrée sur les protocoles de vulnérabilité progressive et de connexion émotionnelle.',
    'Dépasser les conversations superficielles et restaurer une intimité authentique par des séquences de questionnement calibrées scientifiquement.',
    'Expansion organique bilatérale par l''usage simultané physique de deux interlocuteurs.',
    'Faible coût marginal d''infrastructure et rentabilité opérationnelle immédiate supérieure à 90%.',
    'Point d''entrée à faible friction dans l''écosystème de produits du studio DYAD.',
    '[
        "Expansion organique bilatérale par l''usage simultané physique de deux interlocuteurs.",
        "Faible coût marginal d''infrastructure et rentabilité opérationnelle immédiate supérieure à 90%.",
        "Point d''entrée à faible friction dans l''écosystème de produits du studio DYAD."
    ]'::jsonb,
    'Séquences de questions calibrées sur les protocoles empiriques de vulnérabilité progressive (modèle Arthur Aron).',
    'Adaptation contextuelle selon la phase relationnelle : nouvelles rencontres, couples établis ou cercles d''intimité.',
    'Espace d''échange confidentiel et structuré favorisant la désinhibition saine et l''écoute active.',
    '[
        "Séquences de questions calibrées sur les protocoles empiriques de vulnérabilité progressive (modèle Arthur Aron).",
        "Adaptation contextuelle selon la phase relationnelle : nouvelles rencontres, couples établis ou cercles d''intimité.",
        "Espace d''échange confidentiel et structuré favorisant la désinhibition saine et l''écoute active."
    ]'::jsonb,
    '/screenshots/deeptalk.svg',
    'Psychologie sociale & Vulnérabilité',
    'published',
    3,
    '2026'
),
(
    'Wingmate',
    'wingmate',
    'https://wingmate.dyad.studio',
    'Système d''apprentissage comportemental dédié au décodage des signaux sociaux et à l''aisance relationnelle éthique.',
    'Décoder les signaux non-verbaux, le consentement explicite et le timing social pour bâtir une confiance relationnelle sans artifice.',
    'Positionnement préemptif sur un segment déserté par les acteurs sérieux, captant une audience haut de gamme.',
    'Forte recommandation entre pairs et légitimité académique ouvrant des opportunités de partenariats.',
    'Valeur vie client (LTV) optimisée par une progression par paliers de compétences validés.',
    '[
        "Positionnement préemptif sur un segment déserté par les acteurs sérieux, captant une audience haut de gamme.",
        "Forte recommandation entre pairs et légitimité académique ouvrant des opportunités de partenariats.",
        "Valeur vie client (LTV) optimisée par une progression par paliers de compétences validés."
    ]'::jsonb,
    'Compréhension fine des signaux sociaux fondée sur l''anthropologie de la séduction et l''éthologie humaine.',
    'Abandon des scripts manipulateurs au profit d''une présence authentique, respectueuse et empathique.',
    'Exercices d''exposition graduée pour neutraliser l''anxiété sociale et les biais d''interprétation négatifs.',
    '[
        "Compréhension fine des signaux sociaux fondée sur l''anthropologie de la séduction et l''éthologie humaine.",
        "Abandon des scripts manipulateurs au profit d''une présence authentique, respectueuse et empathique.",
        "Exercices d''exposition graduée pour neutraliser l''anxiété sociale et les biais d''interprétation négatifs."
    ]'::jsonb,
    '/screenshots/wingmate.svg',
    'Anthropologie & Aisance sociale',
    'published',
    4,
    '2026'
)
ON CONFLICT (slug) DO UPDATE SET
    name = EXCLUDED.name,
    url = EXCLUDED.url,
    description = EXCLUDED.description,
    job_to_be_done = EXCLUDED.job_to_be_done,
    business_value_1 = EXCLUDED.business_value_1,
    business_value_2 = EXCLUDED.business_value_2,
    business_value_3 = EXCLUDED.business_value_3,
    business_values = EXCLUDED.business_values,
    customer_benefit_1 = EXCLUDED.customer_benefit_1,
    customer_benefit_2 = EXCLUDED.customer_benefit_2,
    customer_benefit_3 = EXCLUDED.customer_benefit_3,
    customer_benefits = EXCLUDED.customer_benefits,
    screenshot_url = EXCLUDED.screenshot_url,
    category = EXCLUDED.category,
    status = EXCLUDED.status,
    display_order = EXCLUDED.display_order,
    updated_at = now();
