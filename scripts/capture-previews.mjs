import fs from 'node:fs';
import path from 'node:path';

/**
 * Repeatable vertical front-page capture script (390x844 portrait viewport)
 * Reads strictly from the bundled `Dyad` tab snapshot (src/data/dyad-snapshot.json)
 * and saves PNG captures to public/previews/<id>.png.
 *
 * Usage:
 *   npm install -D playwright
 *   npx playwright install chromium
 *   node scripts/capture-previews.mjs              # captures missing previews only
 *   node scripts/capture-previews.mjs --limit=10   # captures first 10 missing
 *   node scripts/capture-previews.mjs --force      # overwrites existing previews
 */

const SNAPSHOT_PATH = path.join(process.cwd(), 'src', 'data', 'dyad-snapshot.json');
const OUT_DIR = path.join(process.cwd(), 'public', 'previews');

const args = process.argv.slice(2);
const force = args.includes('--force');
const limitArg = args.find((a) => a.startsWith('--limit='));
const limit = limitArg ? Number.parseInt(limitArg.split('=')[1], 10) : Infinity;

async function main() {
  let playwright;
  try {
    playwright = await import('playwright');
  } catch {
    console.error(
      'Playwright is not installed. Run:\n  npm install -D playwright && npx playwright install chromium'
    );
    process.exit(1);
  }

  const snapshot = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, 'utf-8'));
  const items = Array.isArray(snapshot.items) ? snapshot.items : [];
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const targets = items
    .filter((item) => {
      if (!item.url || !/^https:\/\//i.test(item.url)) return false;
      const outPath = path.join(OUT_DIR, `${item.id}.png`);
      return force || !fs.existsSync(outPath);
    })
    .slice(0, limit);

  console.log(`Capturing ${targets.length} vertical front-page previews (390x844)...`);
  if (targets.length === 0) return;

  const browser = await playwright.chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    locale: 'fr-FR',
  });

  let ok = 0;
  let failed = 0;

  for (const item of targets) {
    const outPath = path.join(OUT_DIR, `${item.id}.png`);
    const page = await context.newPage();
    try {
      await page.goto(item.url, { waitUntil: 'networkidle', timeout: 15000 });
      await page.waitForTimeout(800);
      await page.screenshot({ path: outPath, fullPage: false, type: 'png' });
      ok++;
      console.log(`[OK]   #${item.id} ${item.name} -> public/previews/${item.id}.png`);
    } catch (err) {
      failed++;
      console.warn(`[SKIP] #${item.id} ${item.name} (${err.message || err})`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log(`Done: ${ok} captured, ${failed} skipped.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
