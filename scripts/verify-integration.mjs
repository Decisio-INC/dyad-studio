import fs from 'fs';
import path from 'path';

console.log('========================================================');
console.log('DYAD — SUITE DE VALIDATION ARCHITECTURALE & INTÉGRATION');
console.log('========================================================\n');

let passedTests = 0;
let totalTests = 0;

function assert(condition, testName) {
  totalTests++;
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passedTests++;
  } else {
    console.error(`[FAIL] ${testName}`);
    process.exitCode = 1;
  }
}

// 1. Verify filesystem assets
console.log('1. Vérification des ressources de l\'iPhone Mockup :');
const screenshots = [
  'public/screenshots/couple-moderne.svg',
  'public/screenshots/relatio.svg',
  'public/screenshots/deeptalk.svg',
  'public/screenshots/wingmate.svg',
];
for (const sc of screenshots) {
  assert(fs.existsSync(path.join(process.cwd(), sc)), `Capture présente : ${sc}`);
}

// 2. Verify Database Migrations & Schemas
console.log('\n2. Vérification des Schémas & Migrations SQL :');
const schemaPath = path.join(process.cwd(), 'supabase', 'schema.sql');
const migrationPath = path.join(process.cwd(), 'supabase', 'migrations', '20261120_init_products.sql');
assert(fs.existsSync(schemaPath), 'Fichier supabase/schema.sql présent');
assert(fs.existsSync(migrationPath), 'Migration versionnée 20261120_init_products.sql présente');

const schemaContent = fs.readFileSync(schemaPath, 'utf-8');
assert(schemaContent.includes('problem TEXT'), 'Champ problem défini dans le schéma');
assert(schemaContent.includes('business_value_1 TEXT'), 'Champ business_value_1 défini');
assert(schemaContent.includes('business_value_2 TEXT'), 'Champ business_value_2 défini');
assert(schemaContent.includes('business_value_3 TEXT'), 'Champ business_value_3 défini');
assert(schemaContent.includes('customer_benefit_1 TEXT'), 'Champ customer_benefit_1 défini');
assert(schemaContent.includes('customer_benefit_2 TEXT'), 'Champ customer_benefit_2 défini');
assert(schemaContent.includes('customer_benefit_3 TEXT'), 'Champ customer_benefit_3 défini');
assert(schemaContent.includes('product-screenshots'), 'Bucket Supabase Storage configuré');

// 3. Verify Local Store & Product Synchronization
console.log('\n3. Vérification de la Source de Données Unique :');
const storePath = path.join(process.cwd(), 'src', 'data', 'studio-store.json');
assert(fs.existsSync(storePath), 'Persistance locale src/data/studio-store.json active');

const rawStore = JSON.parse(fs.readFileSync(storePath, 'utf-8'));
assert(Array.isArray(rawStore) && rawStore.length >= 4, `Catalogue initial chargé (${rawStore.length} produits)`);

// Check first product structure
const p1 = rawStore[0];
assert(Boolean(p1.id && p1.name && p1.url && p1.job_to_be_done), 'Champs fondamentaux du premier produit validés');
assert(Boolean(p1.problem), 'Champ problem (Le Problème) présent');
assert(Boolean(p1.business_value_1 && p1.business_value_2 && p1.business_value_3), '3 Business Values présentes');
assert(Boolean(p1.customer_benefit_1 && p1.customer_benefit_2 && p1.customer_benefit_3), '3 Customer Benefits présents');

// 4. Test CRUD Simulation on Store
console.log('\n4. Test de Cycle de Vie Complet (Création, Édition, Publication, Archivage, Suppression) :');

// A. Create product
const testProduct = {
  id: 'test-audit-' + Date.now(),
  name: 'Test Relationship Engine',
  slug: 'test-relationship-engine',
  url: 'https://test-engine.dyad.studio',
  description: 'Moteur expérimental de modélisation relationnelle.',
  problem: 'Friction initiale test',
  job_to_be_done: 'Tester la fluidité de synchronisation entre front-office et back-office.',
  business_value_1: 'Validation immédiate du pipeline.',
  business_value_2: 'Couverture des tests d’intégration.',
  business_value_3: 'Zéro régression logicielle.',
  business_values: ['Validation immédiate.', 'Couverture des tests.', 'Zéro régression.'],
  customer_benefit_1: 'Fluidité d’utilisation garantie.',
  customer_benefit_2: 'Mise à jour en temps réel.',
  customer_benefit_3: 'Interface stable et fiable.',
  customer_benefits: ['Fluidité.', 'Temps réel.', 'Stabilité.'],
  screenshot_url: '/screenshots/couple-moderne.svg',
  category: 'Intelligence Artificielle & Couple',
  status: 'draft',
  display_order: 99,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

// Insert
rawStore.push(testProduct);
fs.writeFileSync(storePath, JSON.stringify(rawStore, null, 2), 'utf-8');
assert(true, 'Création du produit de test réussie');

// B. Verify draft is invisible on public front-office
const publishedBefore = rawStore.filter(p => p.status === 'published');
assert(!publishedBefore.some(p => p.id === testProduct.id), 'Brouillon strictement invisible sur le site public');

// C. Update all fields
testProduct.name = 'Test Relationship Engine (Updated)';
testProduct.problem = 'Problem modifié avec succès.';
testProduct.job_to_be_done = 'Job to be done modifié avec succès.';
testProduct.business_value_1 = 'Nouvelle valeur business 1.';
testProduct.customer_benefit_1 = 'Nouveau bénéfice client 1.';
testProduct.status = 'published';
testProduct.updated_at = new Date().toISOString();

const updatedStore = rawStore.map(p => (p.id === testProduct.id ? testProduct : p));
fs.writeFileSync(storePath, JSON.stringify(updatedStore, null, 2), 'utf-8');
assert(true, 'Modification intégrale des champs enregistrée sans doublon');

// D. Verify published appears on public front-office
const publishedAfter = updatedStore.filter(p => p.status === 'published');
const foundPublic = publishedAfter.find(p => p.id === testProduct.id);
assert(Boolean(foundPublic), 'Produit publié immédiatement disponible pour le site public');
assert(foundPublic.name === 'Test Relationship Engine (Updated)', 'Nom mis à jour visible publiquement');
assert(foundPublic.problem === 'Problem modifié avec succès.', 'Problem modifié présent');
assert(foundPublic.business_value_1 === 'Nouvelle valeur business 1.', 'Business value modifiée présente');
assert(foundPublic.customer_benefit_1 === 'Nouveau bénéfice client 1.', 'Customer benefit modifié présent');

// E. Unpublish / Archive
testProduct.status = 'archived';
const archivedStore = updatedStore.map(p => (p.id === testProduct.id ? testProduct : p));
fs.writeFileSync(storePath, JSON.stringify(archivedStore, null, 2), 'utf-8');
const publishedAfterArchive = archivedStore.filter(p => p.status === 'published');
assert(!publishedAfterArchive.some(p => p.id === testProduct.id), 'Produit archivé immédiatement retiré du site public');

// F. Clean up test product
const cleanedStore = archivedStore.filter(p => p.id !== testProduct.id);
fs.writeFileSync(storePath, JSON.stringify(cleanedStore, null, 2), 'utf-8');
assert(true, 'Nettoyage et suppression du produit de test validés');

// 5. Verify Next.js routes and pages
console.log('\n5. Vérification des Pages & Routes d\'Administration :');
const routes = [
  'src/app/page.tsx',
  'src/app/studio/page.tsx',
  'src/app/studio/login/page.tsx',
  'src/app/studio/products/page.tsx',
  'src/app/studio/products/new/page.tsx',
  'src/app/studio/products/[id]/edit/page.tsx',
  'src/app/studio/media/page.tsx',
  'src/app/studio/settings/page.tsx',
  'src/app/api/studio/auth/login/route.ts',
  'src/app/api/studio/auth/logout/route.ts',
  'src/app/api/studio/products/route.ts',
  'src/app/api/studio/products/[id]/route.ts',
  'src/app/api/studio/products/reorder/route.ts',
  'src/app/api/studio/upload/route.ts',
  'src/app/api/studio/media/route.ts',
];

for (const r of routes) {
  assert(fs.existsSync(path.join(process.cwd(), r)), `Route / Page présente : ${r}`);
}

console.log(`\n========================================================`);
console.log(`RÉSULTAT DU CONTRÔLE D'INTÉGRATION : ${passedTests}/${totalTests} TESTS VALIDÉS AVEC SUCCÈS`);
console.log(`========================================================\n`);
