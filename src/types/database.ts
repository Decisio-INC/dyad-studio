export type ProductStatus = 'published' | 'draft' | 'archived';

export interface Product {
  id: string;
  name: string;
  url: string;
  slug: string;
  problem?: string; // Problème relationnel concret auquel répond le produit
  description?: string;
  job_to_be_done: string;

  // Three explicit internal business values (STRICTLY PRIVATE - Never shown on public site)
  business_value_1?: string;
  business_value_2?: string;
  business_value_3?: string;
  business_values?: string[]; // Array representation for compatibility

  // Three explicit customer benefits (Publicly displayed)
  customer_benefit_1?: string;
  customer_benefit_2?: string;
  customer_benefit_3?: string;
  customer_benefits: string[]; // Array representation for compatibility

  screenshot_url: string;
  category?: string;
  status: ProductStatus;
  display_order: number;
  tags?: string[];
  year?: string;
  created_at?: string;
  updated_at?: string;
}

export type ProductInput = Omit<Product, 'id' | 'slug' | 'created_at' | 'updated_at'> & {
  id?: string;
  slug?: string;
};

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  topic: 'Psychologie' | 'Relations' | 'Sexualité' | 'Sociologie' | 'Anthropologie' | 'Histoire' | 'Technologie';
  excerpt: string;
  content: string[];
  reading_time_minutes: number;
  published_at: string;
  author: string;
  academic_sources?: string[];
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  size_bytes: number;
  created_at: string;
  product_name?: string;
  dimensions?: string;
}

export interface AdminSession {
  email: string;
  authenticated: boolean;
  role: 'super_admin' | 'editor';
}
