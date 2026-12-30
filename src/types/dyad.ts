export type DyadCategoryName =
  | 'Rencontres, Séduction & Marché Amoureux'
  | 'Couple, Stabilité & Engagement'
  | 'Théories, Valeur & Sociologie H/F'
  | 'Attachement & Cycles Émotionnels'
  | 'Rupture & Reconstruction'
  | 'Communication, Conflits & Posture'
  | 'Désir, Sexualité & Intimité';

export interface DyadCategoryMeta {
  name: DyadCategoryName;
  shortLabel: string;
  order: number;
  baselineCount: number;
  scope: string;
  /** Desaturated semantic micro-accent hex (used strictly for dots, active borders, bars) */
  accent: string;
  /** Translucent border/ring accent for subtle active state */
  accentBorder: string;
  /** Translucent surface tint for active micro-badge */
  accentSoft: string;
}

export interface DyadRawMetadata {
  index_sequentiel: number | null;
  id_origine: string | null;
  is_active: boolean | null;
  created_at: string | null;
}

export interface DyadSaas {
  /** Raw ID / Index from column A */
  id: string;
  /** Numeric version of ID for deterministic sorting */
  idNumber: number;
  /** Raw name from column B */
  rawName: string;
  /** Extracted leading emoji or Unicode symbol glyph, if any */
  glyph: string | null;
  /** Clean SaaS name without leading glyph */
  name: string;
  /** Thématique from column C */
  thematique: string;
  /** Exact category name from column D */
  category: string;
  /** Normalized description text (handles swapped Description/URL columns safely) */
  description: string;
  /** Validated https URL (or empty string if invalid) */
  url: string;
  /** Problème à résoudre */
  problem: string;
  /** Job to be Done */
  jobToBeDone: string;
  /** Individual Business Value fields */
  businessValue1: string;
  businessValue2: string;
  businessValue3: string;
  /** Non-empty Business Values array */
  businessValues: string[];
  /** Safely parsed JSON metadata from Autres champs bruts */
  meta: DyadRawMetadata;
  /** Convenience flag: true strictly when meta.is_active === true */
  isActive: boolean;
}

export interface DyadCatalogPayload {
  items: DyadSaas[];
  source: 'live' | 'snapshot';
  syncedAt: string;
  spreadsheetId: string;
  sheetName: 'Dyad';
  gid: '1674239507';
  totalCount: number;
  activeCount: number;
  categoryCount: number;
  categoryCounts: Record<string, number>;
}
