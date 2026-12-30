import fs from 'fs';
import path from 'path';
import { Product, ProductInput, ProductStatus } from '@/types/database';
import { getServerSupabaseClient } from './supabase';
import { VERIFIED_STUDIO_PRODUCTS } from './products';

const STORE_PATH = path.join(process.cwd(), 'src', 'data', 'studio-store.json');

// Ensure data folder and file exist for local fallback persistence
function getLocalStore(): Product[] {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      const dir = path.dirname(STORE_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      // Populate with initial verified products
      const initial = VERIFIED_STUDIO_PRODUCTS.map((p, idx) => ({
        ...p,
        business_value_1: p.business_values?.[0] || 'Génération de revenus récurrents.',
        business_value_2: p.business_values?.[1] || 'Acquisition organique à fort coefficient.',
        business_value_3: p.business_values?.[2] || 'Constitution d’un dataset propriétaire.',
        customer_benefit_1: p.customer_benefits?.[0] || '',
        customer_benefit_2: p.customer_benefits?.[1] || '',
        customer_benefit_3: p.customer_benefits?.[2] || '',
        display_order: idx + 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }));
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (error) {
    console.warn('[DYAD Studio] Error reading local store:', error);
    return VERIFIED_STUDIO_PRODUCTS;
  }
}

function saveLocalStore(products: Product[]) {
  try {
    const dir = path.dirname(STORE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(products, null, 2), 'utf-8');
  } catch (error) {
    console.error('[DYAD Studio] Error saving local store:', error);
  }
}

/**
 * Normalizes a product record so that both array representations and individual fields are coherent.
 */
export function normalizeProduct(p: any): Product {
  const b1 = p.business_value_1 || p.business_values?.[0] || '';
  const b2 = p.business_value_2 || p.business_values?.[1] || '';
  const b3 = p.business_value_3 || p.business_values?.[2] || '';

  const c1 = p.customer_benefit_1 || p.customer_benefits?.[0] || '';
  const c2 = p.customer_benefit_2 || p.customer_benefits?.[1] || '';
  const c3 = p.customer_benefit_3 || p.customer_benefits?.[2] || '';

  return {
    id: p.id,
    name: p.name,
    slug: p.slug || p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    url: p.url,
    problem: p.problem || '',
    description: p.description || '',
    job_to_be_done: p.job_to_be_done,
    business_value_1: b1,
    business_value_2: b2,
    business_value_3: b3,
    business_values: [b1, b2, b3],
    customer_benefit_1: c1,
    customer_benefit_2: c2,
    customer_benefit_3: c3,
    customer_benefits: [c1, c2, c3],
    screenshot_url: p.screenshot_url || '/screenshots/couple-moderne.svg',
    category: p.category || 'Intelligence Relationnelle',
    status: (p.status as ProductStatus) || 'draft',
    display_order: typeof p.display_order === 'number' ? p.display_order : 999,
    tags: p.tags || [],
    year: p.year || new Date().getFullYear().toString(),
    created_at: p.created_at || new Date().toISOString(),
    updated_at: p.updated_at || new Date().toISOString(),
  };
}

/**
 * Retrieves all studio products (including draft and archived) for back-office administration.
 */
export async function getAllStudioProducts(): Promise<Product[]> {
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map(normalizeProduct);
      }
    } catch (e) {
      console.warn('[DYAD Studio] Supabase query failed, using local store:', e);
    }
  }

  // Fallback local store
  const local = getLocalStore();
  return local.map(normalizeProduct).sort((a, b) => a.display_order - b.display_order);
}

/**
 * Retrieves a single product by ID.
 */
export async function getStudioProductById(id: string): Promise<Product | null> {
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (!error && data) {
        return normalizeProduct(data);
      }
    } catch (e) {
      console.warn('[DYAD Studio] Supabase fetch by id failed:', e);
    }
  }

  const local = getLocalStore();
  const match = local.find(p => p.id === id);
  return match ? normalizeProduct(match) : null;
}

/**
 * Creates a new product.
 */
export async function createStudioProduct(input: ProductInput): Promise<Product> {
  const now = new Date().toISOString();
  const id = input.id || 'prod-' + Date.now();
  const slug = input.slug || input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const b1 = input.business_value_1 || input.business_values?.[0] || '';
  const b2 = input.business_value_2 || input.business_values?.[1] || '';
  const b3 = input.business_value_3 || input.business_values?.[2] || '';

  const c1 = input.customer_benefit_1 || input.customer_benefits?.[0] || '';
  const c2 = input.customer_benefit_2 || input.customer_benefits?.[1] || '';
  const c3 = input.customer_benefit_3 || input.customer_benefits?.[2] || '';

  const newProduct: Product = {
    id,
    name: input.name.trim(),
    slug,
    url: input.url.trim(),
    description: input.description?.trim() || '',
    problem: input.problem?.trim() || '',
    job_to_be_done: input.job_to_be_done.trim(),
    business_value_1: b1,
    business_value_2: b2,
    business_value_3: b3,
    business_values: [b1, b2, b3],
    customer_benefit_1: c1,
    customer_benefit_2: c2,
    customer_benefit_3: c3,
    customer_benefits: [c1, c2, c3],
    screenshot_url: input.screenshot_url || '/screenshots/couple-moderne.svg',
    category: input.category || 'Intelligence Relationnelle',
    status: input.status || 'draft',
    display_order: input.display_order ?? 1,
    tags: input.tags || [],
    year: input.year || new Date().getFullYear().toString(),
    created_at: now,
    updated_at: now,
  };

  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from('products').insert([newProduct]);
    } catch (e) {
      console.warn('[DYAD Studio] Supabase insert failed, persisting to local store:', e);
    }
  }

  // Also sync with local store
  const local = getLocalStore();
  const updated = [newProduct, ...local];
  saveLocalStore(updated);

  return newProduct;
}

/**
 * Updates an existing product.
 */
export async function updateStudioProduct(id: string, input: Partial<ProductInput>): Promise<Product | null> {
  const existing = await getStudioProductById(id);
  if (!existing) return null;

  const now = new Date().toISOString();

  const b1 = (input.business_value_1 ?? input.business_values?.[0] ?? existing.business_value_1) || '';
  const b2 = (input.business_value_2 ?? input.business_values?.[1] ?? existing.business_value_2) || '';
  const b3 = (input.business_value_3 ?? input.business_values?.[2] ?? existing.business_value_3) || '';

  const c1 = (input.customer_benefit_1 ?? input.customer_benefits?.[0] ?? existing.customer_benefit_1) || '';
  const c2 = (input.customer_benefit_2 ?? input.customer_benefits?.[1] ?? existing.customer_benefit_2) || '';
  const c3 = (input.customer_benefit_3 ?? input.customer_benefits?.[2] ?? existing.customer_benefit_3) || '';

  const updated: Product = {
    ...existing,
    name: input.name !== undefined ? input.name.trim() : existing.name,
    url: input.url !== undefined ? input.url.trim() : existing.url,
    description: input.description !== undefined ? input.description.trim() : existing.description,
    problem: input.problem !== undefined ? input.problem.trim() : (existing.problem || ''),
    job_to_be_done: input.job_to_be_done !== undefined ? input.job_to_be_done.trim() : existing.job_to_be_done,
    business_value_1: b1,
    business_value_2: b2,
    business_value_3: b3,
    business_values: [b1, b2, b3],
    customer_benefit_1: c1,
    customer_benefit_2: c2,
    customer_benefit_3: c3,
    customer_benefits: [c1, c2, c3],
    screenshot_url: input.screenshot_url !== undefined ? input.screenshot_url : existing.screenshot_url,
    category: input.category !== undefined ? input.category : existing.category,
    status: input.status !== undefined ? input.status : existing.status,
    display_order: input.display_order !== undefined ? input.display_order : existing.display_order,
    updated_at: now,
  };

  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from('products').update(updated).eq('id', id);
    } catch (e) {
      console.warn('[DYAD Studio] Supabase update failed:', e);
    }
  }

  const local = getLocalStore();
  const nextList = local.map(p => (p.id === id ? updated : p));
  saveLocalStore(nextList);

  return updated;
}

/**
 * Deletes a product.
 */
export async function deleteStudioProduct(id: string): Promise<boolean> {
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from('products').delete().eq('id', id);
    } catch (e) {
      console.warn('[DYAD Studio] Supabase delete failed:', e);
    }
  }

  const local = getLocalStore();
  const filtered = local.filter(p => p.id !== id);
  saveLocalStore(filtered);

  return true;
}

/**
 * Reorders product items according to an array of product IDs.
 */
export async function reorderStudioProducts(orderedIds: string[]): Promise<boolean> {
  const local = getLocalStore();
  const updated = local.map(p => {
    const idx = orderedIds.indexOf(p.id);
    if (idx !== -1) {
      return { ...p, display_order: idx + 1, updated_at: new Date().toISOString() };
    }
    return p;
  });

  saveLocalStore(updated);

  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      for (let i = 0; i < orderedIds.length; i++) {
        await supabase
          .from('products')
          .update({ display_order: i + 1, updated_at: new Date().toISOString() })
          .eq('id', orderedIds[i]);
      }
    } catch (e) {
      console.warn('[DYAD Studio] Supabase reorder failed:', e);
    }
  }

  return true;
}
