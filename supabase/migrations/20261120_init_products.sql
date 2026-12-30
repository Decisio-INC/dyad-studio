-- ==============================================================================
-- DYAD — MIGRATION 20261120_init_products.sql
-- Table structure, indexes, RLS and triggers for DYAD Portfolio CMS
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    url TEXT NOT NULL,
    description TEXT DEFAULT '',
    job_to_be_done TEXT NOT NULL,
    
    -- Three editorial business values
    business_value_1 TEXT,
    business_value_2 TEXT,
    business_value_3 TEXT,
    business_values JSONB NOT NULL DEFAULT '[]'::jsonb,

    -- Three customer benefits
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

-- Index for ordering and filtering
CREATE INDEX IF NOT EXISTS idx_products_status_order ON public.products (status, display_order ASC);
CREATE INDEX IF NOT EXISTS idx_products_updated_at ON public.products (updated_at DESC);

-- Automatic updated_at timestamp trigger
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_products_updated_at ON public.products;
CREATE TRIGGER trigger_products_updated_at
    BEFORE UPDATE ON public.products
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- 3. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Public can read all published products
DROP POLICY IF EXISTS "Public can view published products" ON public.products;
CREATE POLICY "Public can view published products"
    ON public.products
    FOR SELECT
    TO anon, authenticated
    USING (status = 'published');

-- Authenticated studio administrators have full access
DROP POLICY IF EXISTS "Authenticated admins can manage products" ON public.products;
CREATE POLICY "Authenticated admins can manage products"
    ON public.products
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 4. STORAGE BUCKET
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-screenshots', 'product-screenshots', true)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS
CREATE POLICY "Public Read Screenshots"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'product-screenshots');

CREATE POLICY "Admin Upload Screenshots"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'product-screenshots');

CREATE POLICY "Admin Delete Screenshots"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'product-screenshots');
