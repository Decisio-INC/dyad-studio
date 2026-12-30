import fs from 'node:fs';
import path from 'node:path';

/**
 * Strictly read-only sync script for the `Dyad` tab (gid=1674239507) ONLY.
 * Never accesses, reads, or modifies any other tab in the spreadsheet.
 */
const SPREADSHEET_ID = '1_S0WnJOXL6o8-Un7bVojPCSiq2XXiFSDQhmcGo6JNI8';
const SHEET_GID = '1674239507';
const READONLY_CSV_URL = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv&gid=${SHEET_GID}`;

function parseCsv(input) {
  const rows = [];
  let row = [];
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

function normalizeExternalUrl(raw) {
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

function extractLeadingGlyph(rawName) {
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

function parseRawMetadata(rawJson) {
  const fallback = {
    index_sequentiel: null,
    id_origine: null,
    is_active: null,
    created_at: null,
  };
  const trimmed = (rawJson || '').trim();
  if (!trimmed) return fallback;
  try {
    const parsed = JSON.parse(trimmed);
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

async function main() {
  const res = await fetch(READONLY_CSV_URL, { method: 'GET' });
  if (!res.ok) {
    throw new Error(`Failed to fetch Dyad tab CSV: HTTP ${res.status}`);
  }
  const csv = await res.text();
  const rows = parseCsv(csv);
  const dataRows = rows.slice(1);
  const httpUrlRe = /^https?:\/\/\S+$/i;

  const items = [];
  for (const row of dataRows) {
    const id = (row[0] || '').trim();
    const rawName = (row[1] || '').trim();
    if (!id && !rawName) continue;

    const thematique = (row[2] || '').trim() || 'Dynamiques sociales & Relations';
    const category = (row[3] || '').trim();
    const colE = (row[4] || '').trim();
    const colF = (row[5] || '').trim();

    const colEIsUrl = httpUrlRe.test(colE);
    const colFIsUrl = httpUrlRe.test(colF);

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

  items.sort((a, b) => a.idNumber - b.idNumber || a.name.localeCompare(b.name, 'fr'));

  const outPath = path.join(process.cwd(), 'src', 'data', 'dyad-snapshot.json');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        spreadsheetId: SPREADSHEET_ID,
        sheetName: 'Dyad',
        gid: SHEET_GID,
        syncedAt: new Date().toISOString(),
        items,
      },
      null,
      2
    ),
    'utf-8'
  );

  const active = items.filter((i) => i.isActive).length;
  console.log(`[OK] Synced ${items.length} SaaS (${active} active) from read-only Dyad tab (gid=${SHEET_GID}) -> ${outPath}`);
}

main().catch((err) => {
  console.error('[ERROR]', err);
  process.exit(1);
});
