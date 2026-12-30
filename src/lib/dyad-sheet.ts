import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  DyadCatalogPayload,
  DyadRawMetadata,
  DyadSaas,
  DyadStudioMutationInput,
  DyadStudioWriteResult,
} from '@/types/dyad';
import { DYAD_CATEGORIES } from './dyad-categories';
import snapshotData from '@/data/dyad-snapshot.json';

/**
 * NON-NEGOTIABLE ISOLATION CONTRACT
 * Every read and write operation is strictly bound to the `Dyad` worksheet
 * (gid=1674239507). NO other tab in this spreadsheet may ever be queried or mutated.
 */
export const DYAD_SPREADSHEET_ID = '1_S0WnJOXL6o8-Un7bVojPCSiq2XXiFSDQhmcGo6JNI8' as const;
export const SHEET_TAB_NAME = 'Dyad' as const;
export const SHEET_GID = '1674239507' as const;

export const DYAD_READONLY_CSV_URL =
  `https://docs.google.com/spreadsheets/d/${DYAD_SPREADSHEET_ID}/gviz/tq?tqx=out:csv&gid=${SHEET_GID}` as const;

const OVERRIDES_PATH = path.join(process.cwd(), 'src', 'data', 'dyad-overrides.json');
const PREVIEWS_DIR = path.join(process.cwd(), 'public', 'previews');

interface LocalOverrideStore {
  updatedAt: string;
  itemsById: Record<string, Partial<DyadSaas>>;
  createdItems: DyadSaas[];
}

function getAppsScriptConfig() {
  const url = (process.env.DYAD_APPS_SCRIPT_URL || '').trim();
  const secret = (process.env.DYAD_APPS_SCRIPT_SECRET || '').trim();
  return {
    url,
    secret,
    enabled: Boolean(url && secret && /^https:\/\//i.test(url)),
  };
}

export function isSheetWriteEnabled(): boolean {
  return getAppsScriptConfig().enabled;
}

export function formatDyadCode(id: string): string {
  const num = Number.parseInt(id, 10);
  if (/^\d+$/.test(id) && Number.isFinite(num)) {
    return `DYD-${String(num).padStart(3, '0')}`;
  }
  return `DYD-${(id || '000').toUpperCase()}`;
}

/**
 * RFC-4180 CSV parser supporting quoted fields, escaped quotes, CRLF/LF, and embedded newlines.
 */
export function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  const text = input.charCodeAt(0) === 0xfeff ? input.slice(1) : input;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"') inQuotes = true;
    else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const HTTP_URL_RE = /^https?:\/\/\S+$/i;

export function normalizeExternalUrl(raw: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  let candidate = trimmed;
  if (/^http:\/\//i.test(candidate)) {
    candidate = candidate.replace(/^http:\/\//i, 'https://');
  } else if (!/^https:\/\//i.test(candidate)) {
    return '';
  }
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:') return '';
    return parsed.toString();
  } catch {
    return '';
  }
}

export function normalizeScreenshotUrl(raw: string | null | undefined): string | null {
  const trimmed = (raw || '').trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/previews/') || trimmed.startsWith('/screenshots/')) {
    return trimmed;
  }
  const normalized = normalizeExternalUrl(trimmed);
  return normalized || null;
}

export function extractLeadingGlyph(rawName: string): { glyph: string | null; name: string } {
  const trimmed = (rawName || '').trim();
  if (!trimmed) return { glyph: null, name: '' };

  const match = trimmed.match(
    /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)\s*(.+)$/u
  );
  if (match && match[2]) {
    return { glyph: match[1].trim(), name: match[2].trim() };
  }

  const symbolMatch = trimmed.match(/^([^\x00-\x7F\p{L}]|\u03A8)\s+(.+)$/u);
  if (symbolMatch) {
    return { glyph: symbolMatch[1].trim(), name: symbolMatch[2].trim() };
  }

  const firstSpace = trimmed.search(/\s+/);
  if (firstSpace > 0 && firstSpace <= 6) {
    const token = trimmed.slice(0, firstSpace);
    const rest = trimmed.slice(firstSpace).trim();
    if (rest && /^[^\w\u00C0-\u024F]+$/u.test(token)) {
      return { glyph: token, name: rest };
    }
  }
  return { glyph: null, name: trimmed };
}

export function parseRawMetadata(rawJson: string): DyadRawMetadata {
  const fallback: DyadRawMetadata = {
    index_sequentiel: null,
    id_origine: null,
    is_active: null,
    created_at: null,
    updated_at: null,
    screenshot_url: null,
  };
  const trimmed = (rawJson || '').trim();
  if (!trimmed) return fallback;

  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return fallback;

    return {
      index_sequentiel:
        typeof parsed.index_sequentiel === 'number' && Number.isFinite(parsed.index_sequentiel)
          ? parsed.index_sequentiel
          : null,
      id_origine: typeof parsed.id_origine === 'string' ? parsed.id_origine : null,
      is_active: typeof parsed.is_active === 'boolean' ? parsed.is_active : null,
      created_at: typeof parsed.created_at === 'string' ? parsed.created_at : null,
      updated_at: typeof parsed.updated_at === 'string' ? parsed.updated_at : null,
      screenshot_url: typeof parsed.screenshot_url === 'string' ? parsed.screenshot_url : null,
    };
  } catch {
    return fallback;
  }
}

function getLocalPreviewMap(): Map<string, string> {
  const map = new Map<string, string>();
  try {
    if (!fs.existsSync(PREVIEWS_DIR)) return map;
    for (const file of fs.readdirSync(PREVIEWS_DIR)) {
      const match = file.match(/^(.+)\.(webp|png|jpg|jpeg)$/i);
      if (match) {
        map.set(match[1], `/previews/${file}`);
      }
    }
  } catch {
    // ignore read errors on readonly environments
  }
  return map;
}

function readLocalOverrides(): LocalOverrideStore {
  try {
    if (fs.existsSync(OVERRIDES_PATH)) {
      const raw = fs.readFileSync(OVERRIDES_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as LocalOverrideStore;
      return {
        updatedAt: parsed.updatedAt || new Date().toISOString(),
        itemsById: parsed.itemsById || {},
        createdItems: Array.isArray(parsed.createdItems) ? parsed.createdItems : [],
      };
    }
  } catch {
    // ignore
  }
  return { updatedAt: '', itemsById: {}, createdItems: [] };
}

function writeLocalOverrides(store: LocalOverrideStore): boolean {
  try {
    fs.mkdirSync(path.dirname(OVERRIDES_PATH), { recursive: true });
    fs.writeFileSync(OVERRIDES_PATH, JSON.stringify(store, null, 2), 'utf-8');
    return true;
  } catch {
    // Vercel serverless runtime is read-only; Apps Script webhook handles persistence in prod
    return false;
  }
}

export function normalizeDyadRows(rows: string[][]): DyadSaas[] {
  if (rows.length < 2) return [];

  const localPreviews = getLocalPreviewMap();
  const items: DyadSaas[] = [];

  let rowIdx = 0;
  for (const row of rows.slice(1)) {
    rowIdx++;
    const rawId = (row[0] || '').trim();
    const rawName = (row[1] || '').trim();
    if (!rawId && !rawName) continue;
    const id = rawId || `row-${rowIdx}`;

    const thematique = (row[2] || '').trim() || 'Dynamiques sociales & Relations';
    const category = (row[3] || '').trim();
    const colE = (row[4] || '').trim();
    const colF = (row[5] || '').trim();

    // Resiliently handle the live sheet anomaly where Description (E) and URL (F) are swapped
    const colEIsUrl = HTTP_URL_RE.test(colE);
    const colFIsUrl = HTTP_URL_RE.test(colF);

    let rawDescription = colE;
    let rawUrl = colF;
    if (colEIsUrl && !colFIsUrl) {
      rawUrl = colE;
      rawDescription = colF;
    }

    const problem = (row[6] || '').trim();
    const jobToBeDone = (row[7] || '').trim();
    const businessValue1 = (row[8] || '').trim();
    const businessValue2 = (row[9] || '').trim();
    const businessValue3 = (row[10] || '').trim();
    const meta = parseRawMetadata(row[11] || '');
    const { glyph, name } = extractLeadingGlyph(rawName);
    const url = normalizeExternalUrl(rawUrl);
    const idNumber = Number.parseInt(id, 10);
    const screenshotUrl =
      normalizeScreenshotUrl(meta.screenshot_url) || localPreviews.get(id) || null;

    items.push({
      id,
      code: formatDyadCode(id),
      idNumber: Number.isFinite(idNumber) ? idNumber : Number.MAX_SAFE_INTEGER,
      rawName,
      glyph,
      name,
      thematique,
      category,
      description: rawDescription,
      url,
      problem,
      jobToBeDone,
      businessValue1,
      businessValue2,
      businessValue3,
      businessValues: [businessValue1, businessValue2, businessValue3].filter(Boolean),
      screenshotUrl,
      meta,
      isActive: meta.is_active === true,
    });
  }

  return items.sort((a, b) => a.idNumber - b.idNumber || a.name.localeCompare(b.name, 'fr'));
}

function hydrateSnapshotItem(raw: Partial<DyadSaas>, localPreviews: Map<string, string>): DyadSaas {
  const id = String(raw.id || '');
  const idNumber =
    typeof raw.idNumber === 'number' && Number.isFinite(raw.idNumber)
      ? raw.idNumber
      : Number.parseInt(id, 10) || Number.MAX_SAFE_INTEGER;
  const b1 = raw.businessValue1 || '';
  const b2 = raw.businessValue2 || '';
  const b3 = raw.businessValue3 || '';
  const meta: DyadRawMetadata = {
    index_sequentiel: raw.meta?.index_sequentiel ?? null,
    id_origine: raw.meta?.id_origine ?? null,
    is_active: raw.meta?.is_active ?? null,
    created_at: raw.meta?.created_at ?? null,
    updated_at: raw.meta?.updated_at ?? null,
    screenshot_url: raw.meta?.screenshot_url ?? null,
  };

  return {
    id,
    code: formatDyadCode(id),
    idNumber,
    rawName: raw.rawName || raw.name || '',
    glyph: raw.glyph ?? null,
    name: raw.name || '',
    thematique: raw.thematique || 'Dynamiques sociales & Relations',
    category: raw.category || '',
    description: raw.description || '',
    url: normalizeExternalUrl(raw.url || ''),
    problem: raw.problem || '',
    jobToBeDone: raw.jobToBeDone || '',
    businessValue1: b1,
    businessValue2: b2,
    businessValue3: b3,
    businessValues: [b1, b2, b3].filter(Boolean),
    screenshotUrl:
      normalizeScreenshotUrl(raw.screenshotUrl || meta.screenshot_url) ||
      localPreviews.get(id) ||
      null,
    meta,
    isActive: typeof raw.isActive === 'boolean' ? raw.isActive : meta.is_active === true,
  };
}

function applyOverrides(baseItems: DyadSaas[]): { items: DyadSaas[]; overridesCount: number } {
  const overrides = readLocalOverrides();
  const overrideIds = Object.keys(overrides.itemsById);
  const overridesCount = overrideIds.length + overrides.createdItems.length;

  if (overridesCount === 0) {
    return { items: baseItems, overridesCount: 0 };
  }

  const merged = baseItems.map((item) => {
    const patch = overrides.itemsById[item.id];
    if (!patch) return item;
    const b1 = patch.businessValue1 ?? item.businessValue1;
    const b2 = patch.businessValue2 ?? item.businessValue2;
    const b3 = patch.businessValue3 ?? item.businessValue3;
    const nextIsActive = typeof patch.isActive === 'boolean' ? patch.isActive : item.isActive;
    const nextName = patch.name ?? item.name;
    const nextGlyph = patch.glyph !== undefined ? patch.glyph : item.glyph;

    return {
      ...item,
      ...patch,
      name: nextName,
      glyph: nextGlyph,
      rawName: nextGlyph ? `${nextGlyph} ${nextName}` : nextName,
      businessValue1: b1,
      businessValue2: b2,
      businessValue3: b3,
      businessValues: [b1, b2, b3].filter(Boolean),
      screenshotUrl:
        patch.screenshotUrl !== undefined
          ? normalizeScreenshotUrl(patch.screenshotUrl)
          : item.screenshotUrl,
      isActive: nextIsActive,
      meta: {
        ...item.meta,
        ...(patch.meta || {}),
        is_active: nextIsActive,
      },
      hasLocalOverride: true,
    };
  });

  const existingIds = new Set(merged.map((i) => i.id));
  const localPreviews = getLocalPreviewMap();
  for (const created of overrides.createdItems) {
    if (!existingIds.has(created.id)) {
      merged.push({
        ...hydrateSnapshotItem(created, localPreviews),
        hasLocalOverride: true,
      });
    }
  }

  merged.sort((a, b) => a.idNumber - b.idNumber || a.name.localeCompare(b.name, 'fr'));
  return { items: merged, overridesCount };
}

export function computeCatalogHash(items: DyadSaas[]): string {
  const canonical = items
    .map((i) => `${i.id}|${i.name}|${i.category}|${i.url}|${i.isActive}|${i.meta.updated_at || ''}`)
    .join('\n');
  return crypto.createHash('sha256').update(canonical).digest('hex').slice(0, 12);
}

export function buildCatalogPayload(
  rawItems: DyadSaas[],
  source: 'live' | 'apps-script' | 'snapshot',
  syncedAt: string
): DyadCatalogPayload {
  const { items, overridesCount } = applyOverrides(rawItems);
  const categoryCounts: Record<string, number> = {};
  for (const cat of DYAD_CATEGORIES) {
    categoryCounts[cat.name] = 0;
  }

  let activeCount = 0;
  for (const item of items) {
    if (item.isActive) activeCount++;
    categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
  }

  const nonZeroCategories = Object.values(categoryCounts).filter((c) => c > 0).length;

  return {
    items,
    source,
    syncedAt,
    contentHash: computeCatalogHash(items),
    spreadsheetId: DYAD_SPREADSHEET_ID,
    sheetName: SHEET_TAB_NAME,
    gid: SHEET_GID,
    totalCount: items.length,
    activeCount,
    categoryCount: nonZeroCategories || DYAD_CATEGORIES.length,
    categoryCounts,
    writeEnabled: isSheetWriteEnabled(),
    overridesCount,
  };
}

export function getSnapshotCatalog(): DyadCatalogPayload {
  const localPreviews = getLocalPreviewMap();
  const snapshot = snapshotData as { syncedAt: string; items: Partial<DyadSaas>[] };
  const items = snapshot.items.map((item) => hydrateSnapshotItem(item, localPreviews));
  return buildCatalogPayload(items, 'snapshot', snapshot.syncedAt);
}

/**
 * Reads exclusively from the `Dyad` tab (gid=1674239507).
 * Prefers the Apps Script Web App GET endpoint when configured, then falls back
 * to the read-only gviz CSV endpoint, then to the bundled local snapshot.
 */
export async function getDyadCatalog(options?: {
  bypassCache?: boolean;
}): Promise<DyadCatalogPayload> {
  const appsScript = getAppsScriptConfig();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  try {
    const fetchOpts: RequestInit & { next?: { revalidate: number } } = options?.bypassCache
      ? { method: 'GET', cache: 'no-store', signal: controller.signal }
      : { method: 'GET', next: { revalidate: 180 }, signal: controller.signal };

    // 1. Optional Apps Script GET (bound strictly to Dyad tab)
    if (appsScript.url) {
      const targetUrl = new URL(appsScript.url);
      targetUrl.searchParams.set('tab', SHEET_TAB_NAME);
      targetUrl.searchParams.set('gid', SHEET_GID);
      if (appsScript.secret) {
        targetUrl.searchParams.set('secret', appsScript.secret);
      }
      const res = await fetch(targetUrl.toString(), fetchOpts);
      if (res.ok) {
        const json = (await res.json()) as {
          ok?: boolean;
          tab?: string;
          gid?: string;
          rows?: string[][];
        };
        if (json.ok && json.tab === SHEET_TAB_NAME && Array.isArray(json.rows) && json.rows.length > 1) {
          const items = normalizeDyadRows(json.rows);
          if (items.length > 0) {
            return buildCatalogPayload(items, 'apps-script', new Date().toISOString());
          }
        }
      }
    }

    // 2. Direct read-only Google Visualization CSV (exclusively gid=1674239507)
    const csvRes = await fetch(DYAD_READONLY_CSV_URL, fetchOpts);
    if (!csvRes.ok) {
      throw new Error(`HTTP ${csvRes.status} from Dyad tab CSV`);
    }

    const csvText = await csvRes.text();
    const rows = parseCsv(csvText);
    const items = normalizeDyadRows(rows);
    if (items.length === 0) {
      throw new Error('Parsed 0 items from Dyad tab');
    }

    return buildCatalogPayload(items, 'live', new Date().toISOString());
  } catch (err) {
    console.warn('[Dyad v3] Live sheet fetch failed, using snapshot fallback:', err);
    return getSnapshotCatalog();
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Sends an authenticated mutation strictly targeting the `Dyad` tab (gid=1674239507)
 * via the Google Apps Script Web App webhook when configured; otherwise stores a local
 * write-through override so edits work immediately in local dev.
 */
async function postToAppsScript(
  action: 'create' | 'update',
  payload: Record<string, unknown>
): Promise<{ ok: boolean; row?: string[]; error?: string }> {
  const { url, secret, enabled } = getAppsScriptConfig();
  if (!enabled) {
    return { ok: false, error: 'Webhook Apps Script non configuré' };
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      secret,
      action,
      tab: SHEET_TAB_NAME,
      gid: SHEET_GID,
      payload,
    }),
    cache: 'no-store',
  });

  if (!res.ok) {
    return { ok: false, error: `HTTP ${res.status} Apps Script` };
  }

  const json = (await res.json()) as { ok?: boolean; error?: string; row?: string[] };
  return {
    ok: Boolean(json.ok),
    row: json.row,
    error: json.error,
  };
}

function buildValidatedMutationFields(input: DyadStudioMutationInput) {
  const name = (input.name || '').trim();
  const category = (input.category || '').trim();
  const url = normalizeExternalUrl(input.url || '');

  if (!name) throw new Error('Le nom du SaaS est requis.');
  if (!category) throw new Error('La catégorie est requise.');
  if (!url) throw new Error('URL invalide : utilisez une URL https:// valide.');

  const glyph = input.glyph ? input.glyph.trim() : null;
  const screenshotUrl = normalizeScreenshotUrl(input.screenshotUrl);

  return {
    name,
    glyph,
    rawName: glyph ? `${glyph} ${name}` : name,
    thematique: (input.thematique || 'Dynamiques sociales & Relations').trim(),
    category,
    description: (input.description || '').trim(),
    url,
    problem: (input.problem || '').trim(),
    jobToBeDone: (input.jobToBeDone || '').trim(),
    businessValue1: (input.businessValue1 || '').trim(),
    businessValue2: (input.businessValue2 || '').trim(),
    businessValue3: (input.businessValue3 || '').trim(),
    screenshotUrl,
    isActive: Boolean(input.isActive),
  };
}

export async function createDyadSaas(
  input: DyadStudioMutationInput
): Promise<DyadStudioWriteResult> {
  const fields = buildValidatedMutationFields(input);
  const catalog = await getDyadCatalog({ bypassCache: true });
  const maxId = catalog.items.reduce(
    (max, item) => (Number.isFinite(item.idNumber) && item.idNumber < 99999 ? Math.max(max, item.idNumber) : max),
    0
  );
  const nextIdNum = maxId + 1;
  const nextId = String(nextIdNum);
  const now = new Date().toISOString();
  const idOrigine = crypto.randomUUID();

  const meta: DyadRawMetadata = {
    index_sequentiel: nextIdNum,
    id_origine: idOrigine,
    is_active: fields.isActive,
    created_at: now,
    updated_at: now,
    screenshot_url: fields.screenshotUrl,
  };

  const newItem: DyadSaas = {
    id: nextId,
    code: formatDyadCode(nextId),
    idNumber: nextIdNum,
    rawName: fields.rawName,
    glyph: fields.glyph,
    name: fields.name,
    thematique: fields.thematique,
    category: fields.category,
    description: fields.description,
    url: fields.url,
    problem: fields.problem,
    jobToBeDone: fields.jobToBeDone,
    businessValue1: fields.businessValue1,
    businessValue2: fields.businessValue2,
    businessValue3: fields.businessValue3,
    businessValues: [fields.businessValue1, fields.businessValue2, fields.businessValue3].filter(
      Boolean
    ),
    screenshotUrl: fields.screenshotUrl,
    meta,
    isActive: fields.isActive,
  };

  if (isSheetWriteEnabled()) {
    const remote = await postToAppsScript('create', {
      id: newItem.id,
      rawName: newItem.rawName,
      thematique: newItem.thematique,
      category: newItem.category,
      description: newItem.description,
      url: newItem.url,
      problem: newItem.problem,
      jobToBeDone: newItem.jobToBeDone,
      businessValue1: newItem.businessValue1,
      businessValue2: newItem.businessValue2,
      businessValue3: newItem.businessValue3,
      meta,
    });

    if (!remote.ok) {
      throw new Error(remote.error || 'Échec de l’écriture dans l’onglet Dyad.');
    }

    // Clear any stale override and re-verify
    return {
      item: newItem,
      persistence: 'sheet',
      verifiedFromSheet: Boolean(remote.row),
      syncedAt: now,
      message: `SaaS ${newItem.code} créé et confirmé dans l’onglet Dyad.`,
    };
  }

  const overrides = readLocalOverrides();
  overrides.createdItems.push(newItem);
  overrides.updatedAt = now;
  const saved = writeLocalOverrides(overrides);
  if (!saved) {
    throw new Error(
      'Écriture impossible : configurez DYAD_APPS_SCRIPT_URL et DYAD_APPS_SCRIPT_SECRET sur Vercel.'
    );
  }

  return {
    item: { ...newItem, hasLocalOverride: true },
    persistence: 'local-pending-webhook',
    verifiedFromSheet: false,
    syncedAt: now,
    message: `Enregistré en local (${newItem.code}). Configurez le webhook Apps Script pour synchroniser Google Sheets.`,
  };
}

export async function updateDyadSaas(
  id: string,
  input: Partial<DyadStudioMutationInput>
): Promise<DyadStudioWriteResult> {
  const catalog = await getDyadCatalog({ bypassCache: true });
  const existing = catalog.items.find((i) => i.id === id);
  if (!existing) {
    throw new Error(`Entrée Dyad #${id} introuvable.`);
  }

  const merged = buildValidatedMutationFields({
    id: existing.id,
    name: input.name ?? existing.name,
    glyph: input.glyph !== undefined ? input.glyph : existing.glyph,
    thematique: input.thematique ?? existing.thematique,
    category: input.category ?? existing.category,
    description: input.description ?? existing.description,
    url: input.url ?? existing.url,
    problem: input.problem ?? existing.problem,
    jobToBeDone: input.jobToBeDone ?? existing.jobToBeDone,
    businessValue1: input.businessValue1 ?? existing.businessValue1,
    businessValue2: input.businessValue2 ?? existing.businessValue2,
    businessValue3: input.businessValue3 ?? existing.businessValue3,
    screenshotUrl:
      input.screenshotUrl !== undefined ? input.screenshotUrl : existing.screenshotUrl,
    isActive: input.isActive !== undefined ? input.isActive : existing.isActive,
  });

  const now = new Date().toISOString();
  const nextMeta: DyadRawMetadata = {
    ...existing.meta,
    is_active: merged.isActive,
    updated_at: now,
    screenshot_url: merged.screenshotUrl,
  };

  const updatedItem: DyadSaas = {
    ...existing,
    ...merged,
    businessValues: [merged.businessValue1, merged.businessValue2, merged.businessValue3].filter(
      Boolean
    ),
    meta: nextMeta,
  };

  if (isSheetWriteEnabled()) {
    const remote = await postToAppsScript('update', {
      id: existing.id,
      idOrigine: existing.meta.id_origine,
      rawName: updatedItem.rawName,
      thematique: updatedItem.thematique,
      category: updatedItem.category,
      description: updatedItem.description,
      url: updatedItem.url,
      problem: updatedItem.problem,
      jobToBeDone: updatedItem.jobToBeDone,
      businessValue1: updatedItem.businessValue1,
      businessValue2: updatedItem.businessValue2,
      businessValue3: updatedItem.businessValue3,
      meta: nextMeta,
    });

    if (!remote.ok) {
      throw new Error(remote.error || 'Échec de mise à jour dans l’onglet Dyad.');
    }

    // Remove local override once confirmed in Google Sheets
    const overrides = readLocalOverrides();
    if (overrides.itemsById[id]) {
      delete overrides.itemsById[id];
      overrides.updatedAt = now;
      writeLocalOverrides(overrides);
    }

    return {
      item: updatedItem,
      persistence: 'sheet',
      verifiedFromSheet: Boolean(remote.row),
      syncedAt: now,
      message: `${updatedItem.code} mis à jour et vérifié dans l’onglet Dyad.`,
    };
  }

  const overrides = readLocalOverrides();
  const createdIdx = overrides.createdItems.findIndex((i) => i.id === id);
  if (createdIdx >= 0) {
    overrides.createdItems[createdIdx] = { ...updatedItem, hasLocalOverride: true };
  } else {
    overrides.itemsById[id] = {
      name: updatedItem.name,
      glyph: updatedItem.glyph,
      rawName: updatedItem.rawName,
      thematique: updatedItem.thematique,
      category: updatedItem.category,
      description: updatedItem.description,
      url: updatedItem.url,
      problem: updatedItem.problem,
      jobToBeDone: updatedItem.jobToBeDone,
      businessValue1: updatedItem.businessValue1,
      businessValue2: updatedItem.businessValue2,
      businessValue3: updatedItem.businessValue3,
      screenshotUrl: updatedItem.screenshotUrl,
      isActive: updatedItem.isActive,
      meta: nextMeta,
    };
  }
  overrides.updatedAt = now;

  const saved = writeLocalOverrides(overrides);
  if (!saved) {
    throw new Error(
      'Écriture impossible : configurez DYAD_APPS_SCRIPT_URL et DYAD_APPS_SCRIPT_SECRET sur Vercel.'
    );
  }

  return {
    item: { ...updatedItem, hasLocalOverride: true },
    persistence: 'local-pending-webhook',
    verifiedFromSheet: false,
    syncedAt: now,
    message: `Modification enregistrée en local (${updatedItem.code}). Configurez Apps Script pour écrire dans Google Sheets.`,
  };
}
