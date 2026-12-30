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
  /** Sharp B2C value line shown in category headers & sections */
  b2cHook: string;
  /** Refined accent tuned for crisp contrast in both White Mode & Midnight Dark Mode */
  accent: string;
  accentLight: string;
  accentBorder: string;
  accentSoft: string;
}

export interface DyadRawMetadata {
  index_sequentiel: number | null;
  id_origine: string | null;
  is_active: boolean | null;
  created_at: string | null;
  updated_at?: string | null;
  screenshot_url?: string | null;
}

export interface DyadSaas {
  /** Raw ID / Index from column A */
  id: string;
  /** Display index e.g. DYD-002 */
  code: string;
  /** Numeric ID for deterministic ordering */
  idNumber: number;
  /** Raw name from column B */
  rawName: string;
  /** Extracted leading emoji or Unicode symbol glyph */
  glyph: string | null;
  /** Clean SaaS name without leading glyph */
  name: string;
  /** Thématique from column C */
  thematique: string;
  /** Exact category name from column D */
  category: string;
  /** Normalized description text (safely unswaps col E/F if needed) */
  description: string;
  /** Validated https URL */
  url: string;
  /** Problème à résoudre */
  problem: string;
  /** Job to be Done */
  jobToBeDone: string;
  /** Business Value 1..3 */
  businessValue1: string;
  businessValue2: string;
  businessValue3: string;
  businessValues: string[];
  /** Vertical front-page screenshot URL (override, Apps Script meta, or local /previews/ asset) */
  screenshotUrl: string | null;
  /** Safely parsed JSON metadata from Autres champs bruts */
  meta: DyadRawMetadata;
  /** True strictly when meta.is_active === true */
  isActive: boolean;
  /** True if record currently has a local Studio override pending Apps Script write */
  hasLocalOverride?: boolean;
}

export interface DyadCatalogPayload {
  items: DyadSaas[];
  source: 'live' | 'apps-script' | 'snapshot';
  syncedAt: string;
  contentHash: string;
  spreadsheetId: string;
  sheetName: 'Dyad';
  gid: '1674239507';
  totalCount: number;
  activeCount: number;
  categoryCount: number;
  categoryCounts: Record<string, number>;
  writeEnabled: boolean;
  overridesCount: number;
}

export interface DyadStudioMutationInput {
  id?: string;
  name: string;
  glyph?: string | null;
  thematique?: string;
  category: string;
  description: string;
  url: string;
  problem: string;
  jobToBeDone: string;
  businessValue1: string;
  businessValue2: string;
  businessValue3: string;
  screenshotUrl?: string | null;
  isActive: boolean;
}

export interface DyadStudioWriteResult {
  item: DyadSaas;
  persistence: 'sheet' | 'local-pending-webhook';
  verifiedFromSheet: boolean;
  syncedAt: string;
  message: string;
}
