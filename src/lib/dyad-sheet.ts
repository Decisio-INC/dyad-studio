import { DyadCatalogPayload, DyadRawMetadata, DyadSaas } from '@/types/dyad';
import { DYAD_CATEGORIES } from './dyad-categories';
import snapshotData from '@/data/dyad-snapshot.json';

/**
 * STRICT ISOLATION & READ-ONLY CONTRACT
 * Only the `Dyad` tab (gid=1674239507) of this spreadsheet may EVER be queried.
 * All requests are strictly HTTP GET read-only. Zero writes, zero mutations,
 * zero access to any other tab.
 */
export const DYAD_SPREADSHEET_ID = '1_S0WnJOXL6o8-Un7bVojPCSiq2XXiFSDQhmcGo6JNI8' as const;
export const DYAD_SHEET_NAME = 'Dyad' as const;
export const DYAD_SHEET_GID = '1674239507' as const;

export const DYAD_READONLY_CSV_URL =
  `https://docs.google.com/spreadsheets/d/${DYAD_SPREADSHEET_ID}/gviz/tq?tqx=out:csv&gid=${DYAD_SHEET_GID}` as const;

/**
 * RFC-4180 CSV parser supporting quoted fields, escaped quotes (""),
 * CRLF/LF line endings, and embedded newlines.
 */
export function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  // Strip optional UTF-8 BOM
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

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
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

/**
 * Validates and normalizes an external application URL.
 * Upgrades http:// to https:// and rejects unsafe/non-http schemes.
 */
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

/**
 * Splits a leading emoji or Unicode symbol glyph (e.g. "🧬 Labo Analytique", "Ψ Interactions")
 * from the SaaS name for crisp Swiss typographic alignment.
 */
export function extractLeadingGlyph(rawName: string): { glyph: string | null; name: string } {
  const trimmed = (rawName || '').trim();
  if (!trimmed) return { glyph: null, name: '' };

  // Match a leading pictographic emoji (even without trailing space, e.g. "🧍Matrice")
  // or a standalone non-ASCII symbolic character followed by whitespace (e.g. "Ψ Interactions").
  const match = trimmed.match(
    /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)\s*(.+)$/u
  );

  if (match && match[2]) {
    return {
      glyph: match[1].trim(),
      name: match[2].trim(),
    };
  }

  const symbolMatch = trimmed.match(/^([^\x00-\x7F\p{L}]|\u03A8)\s+(.+)$/u);
  if (symbolMatch) {
    return {
      glyph: symbolMatch[1].trim(),
      name: symbolMatch[2].trim(),
    };
  }

  // Secondary check: first whitespace-separated token contains no ASCII letters/digits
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

/**
 * Safely parses `Autres champs bruts` JSON without ever throwing.
 */
export function parseRawMetadata(rawJson: string): DyadRawMetadata {
  const fallback: DyadRawMetadata = {
    index_sequentiel: null,
    id_origine: null,
    is_active: null,
    created_at: null,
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
    };
  } catch {
    return fallback;
  }
}

/**
 * Normalizes parsed CSV rows from the `Dyad` tab into strongly typed DyadSaas records.
 * Handles the real-world sheet anomaly where `Description` (col E) and `URL` (col F)
 * are swapped on rows synced from the origin database.
 */
export function normalizeDyadRows(rows: string[][]): DyadSaas[] {
  if (rows.length < 2) return [];

  const dataRows = rows.slice(1);
  const items: DyadSaas[] = [];

  for (const row of dataRows) {
    const id = (row[0] || '').trim();
    const rawName = (row[1] || '').trim();
    if (!id && !rawName) continue;

    const thematique = (row[2] || '').trim() || 'Dynamiques sociales & Relations';
    const category = (row[3] || '').trim();
    const colE = (row[4] || '').trim();
    const colF = (row[5] || '').trim();

    // Detect swapped Description / URL columns cleanly without mutating the source sheet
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

    items.push({
      id,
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
      meta,
      isActive: meta.is_active === true,
    });
  }

  return items.sort((a, b) => a.idNumber - b.idNumber || a.name.localeCompare(b.name, 'fr'));
}

export function buildCatalogPayload(
  items: DyadSaas[],
  source: 'live' | 'snapshot',
  syncedAt: string
): DyadCatalogPayload {
  const categoryCounts: Record<string, number> = {};
  for (const cat of DYAD_CATEGORIES) {
    categoryCounts[cat.name] = 0;
  }

  let activeCount = 0;
  for (const item of items) {
    if (item.isActive) activeCount++;
    categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
  }

  const nonZeroCategories = Object.values(categoryCounts).filter((count) => count > 0).length;

  return {
    items,
    source,
    syncedAt,
    spreadsheetId: DYAD_SPREADSHEET_ID,
    sheetName: DYAD_SHEET_NAME,
    gid: DYAD_SHEET_GID,
    totalCount: items.length,
    activeCount,
    categoryCount: nonZeroCategories || DYAD_CATEGORIES.length,
    categoryCounts,
  };
}

/**
 * Returns the cached local snapshot generated exclusively from the `Dyad` tab.
 */
export function getSnapshotCatalog(): DyadCatalogPayload {
  const snapshot = snapshotData as { syncedAt: string; items: DyadSaas[] };
  return buildCatalogPayload(snapshot.items, 'snapshot', snapshot.syncedAt);
}

/**
 * Fetches live data exclusively from the `Dyad` tab (gid=1674239507) via read-only GET.
 * Falls back gracefully to the bundled local snapshot if Google Sheets is unreachable.
 */
export async function getDyadCatalog(options?: { bypassCache?: boolean }): Promise<DyadCatalogPayload> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const fetchOptions: RequestInit & { next?: { revalidate: number } } = options?.bypassCache
      ? { method: 'GET', cache: 'no-store', signal: controller.signal }
      : { method: 'GET', next: { revalidate: 300 }, signal: controller.signal };

    const response = await fetch(DYAD_READONLY_CSV_URL, fetchOptions);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} from read-only Dyad sheet`);
    }

    const csvText = await response.text();
    const rows = parseCsv(csvText);
    const items = normalizeDyadRows(rows);

    if (items.length === 0) {
      throw new Error('Parsed 0 items from Dyad sheet');
    }

    return buildCatalogPayload(items, 'live', new Date().toISOString());
  } catch (err) {
    console.warn('[Dyad] Live sheet fetch failed, serving local snapshot:', err);
    return getSnapshotCatalog();
  } finally {
    clearTimeout(timeout);
  }
}
