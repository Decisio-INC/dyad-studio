import fs from 'fs';
import path from 'path';

const projectRoot = 'C:/Users/jerom/.gemini/antigravity/scratch/dyad';

const problemsBySlug = {
  'couple-moderne': "L'accumulation silencieuse de reproches et le décalage d'attentes non formulées qui créent une charge mentale affective et usent le couple au quotidien.",
  'relatio': "La répétition inconsciente de schémas d'attachement anxieux ou évitants qui sabotent les relations et entretiennent une insécurité affective.",
  'deeptalk': "L'érosion de l'intimité causée par des échanges réduits à la logistique du quotidien et la difficulté d'engager des conversations vulnérables et profondes.",
  'wingmate': "L'anxiété d'approche lors des premières rencontres et le recours contre-productif à des scripts de séduction artificiels qui détruisent la confiance réciproque."
};

// 1. Update src/data/studio-store.json
const storePath = path.join(projectRoot, 'src/data/studio-store.json');
if (fs.existsSync(storePath)) {
  const storeData = JSON.parse(fs.readFileSync(storePath, 'utf8'));
  storeData.forEach(p => {
    if (problemsBySlug[p.slug]) {
      p.problem = problemsBySlug[p.slug];
    }
  });
  fs.writeFileSync(storePath, JSON.stringify(storeData, null, 2), 'utf8');
  console.log('[OK] studio-store.json updated with problem fields.');
}

// 2. Update supabase/schema.sql to include problem column
const schemaPath = path.join(projectRoot, 'supabase/schema.sql');
if (fs.existsSync(schemaPath)) {
  let schemaSql = fs.readFileSync(schemaPath, 'utf8');
  if (!schemaSql.includes('problem TEXT')) {
    schemaSql = schemaSql.replace(
      'job_to_be_done TEXT NOT NULL,',
      'problem TEXT,\n    job_to_be_done TEXT NOT NULL,'
    );
    fs.writeFileSync(schemaPath, schemaSql, 'utf8');
    console.log('[OK] supabase/schema.sql updated with problem TEXT column.');
  }
}

// 3. Update rebuild-all.mjs
const rebuildScriptPath = path.join(projectRoot, 'scripts/rebuild-all.mjs');
if (fs.existsSync(rebuildScriptPath)) {
  let rebuildCode = fs.readFileSync(rebuildScriptPath, 'utf8');

  // Add problem to each product in productsData
  rebuildCode = rebuildCode.replace(
    'job_to_be_done: "Comprendre les dynamiques inconscientes, les attentes asymétriques et la charge émotionnelle au sein du couple contemporain grâce à des modélisations sociologiques et systémiques.",',
    'problem: "L\'accumulation silencieuse de reproches et le décalage d\'attentes non formulées qui créent une charge mentale affective et usent le couple au quotidien.",\n    job_to_be_done: "Comprendre les dynamiques inconscientes, les attentes asymétriques et la charge émotionnelle au sein du couple contemporain grâce à des modélisations sociologiques et systémiques.",'
  );

  rebuildCode = rebuildCode.replace(
    'job_to_be_done: "Analyser ses schémas relationnels et styles d\'attachement pour identifier ses déclencheurs émotionnels et transformer durablement sa façon d\'interagir avec autrui.",',
    'problem: "La répétition inconsciente de schémas d\'attachement anxieux ou évitants qui sabotent les relations et entretiennent une insécurité affective.",\n    job_to_be_done: "Analyser ses schémas relationnels et styles d\'attachement pour identifier ses déclencheurs émotionnels et transformer durablement sa façon d\'interagir avec autrui.",'
  );

  rebuildCode = rebuildCode.replace(
    'job_to_be_done: "Dépasser les conversations superficielles et restaurer une intimité authentique par des séquences de questionnement calibrées scientifiquement sur la vulnérabilité réciproque.",',
    'problem: "L\'érosion de l\'intimité causée par des échanges réduits à la logistique du quotidien et la difficulté d\'engager des conversations vulnérables et profondes.",\n    job_to_be_done: "Dépasser les conversations superficielles et restaurer une intimité authentique par des séquences de questionnement calibrées scientifiquement sur la vulnérabilité réciproque.",'
  );

  rebuildCode = rebuildCode.replace(
    'job_to_be_done: "Décoder les signaux non-verbaux, le consentement explicite et le timing social pour bâtir une confiance relationnelle sans artifice, sans manipulation ni scripts toxiques.",',
    'problem: "L\'anxiété d\'approche lors des premières rencontres et le recours contre-productif à des scripts de séduction artificiels qui détruisent la confiance réciproque.",\n    job_to_be_done: "Décoder les signaux non-verbaux, le consentement explicite et le timing social pour bâtir une confiance relationnelle sans artifice, sans manipulation ni scripts toxiques.",'
  );

  // Add problem-box CSS if not present
  if (!rebuildCode.includes('.problem-box {')) {
    rebuildCode = rebuildCode.replace(
      '/* Job to Be Done Box */',
      `/* Problem Box */
    .problem-box {
      background: #FAFAFA;
      border-left: 2px solid #171717;
      padding: 14px 18px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 14px;
    }
    .problem-label {
      font-size: 10px;
      color: #171717;
      font-weight: 700;
      letter-spacing: 0.12em;
      display: block;
      margin-bottom: 5px;
    }
    .problem-text {
      font-size: 13.5px;
      color: #333333;
      line-height: 1.55;
    }

    /* Job to Be Done Box */`
    );
  }

  // Add problem-box HTML above jtbd-box if not present
  if (!rebuildCode.includes('<!-- Le Problème Box -->')) {
    rebuildCode = rebuildCode.replace(
      '<h3 class="product-title">${prod.name}</h3>',
      `<h3 class="product-title">\${prod.name}</h3>

                <!-- Le Problème Box -->
                \${prod.problem ? \`
                <div class="problem-box">
                  <span class="mono problem-label">LE PROBLÈME</span>
                  <p class="problem-text">\${prod.problem}</p>
                </div>\` : ''}`
    );
  }

  fs.writeFileSync(rebuildScriptPath, rebuildCode, 'utf8');
  console.log('[OK] rebuild-all.mjs updated with problem styling and rendering.');
}

console.log('Update script ready to execute.');
