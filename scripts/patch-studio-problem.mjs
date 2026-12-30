import fs from 'fs';
import path from 'path';

const studioHtmlPath = 'C:/Users/jerom/.gemini/antigravity/scratch/dyad/studio.html';
const publicStudioHtmlPath = 'C:/Users/jerom/.gemini/antigravity/scratch/dyad/public/studio.html';

let html = fs.readFileSync(studioHtmlPath, 'utf8');

// 1. Update DEFAULT_PRODUCTS in studio.html to add problem
const problems = {
  'prod-001': "L'accumulation silencieuse de reproches et le décalage d'attentes non formulées qui créent une charge mentale affective et usent le couple au quotidien.",
  'prod-002': "La répétition inconsciente de schémas d'attachement anxieux ou évitants qui sabotent les relations et entretiennent une insécurité affective.",
  'prod-003': "L'érosion de l'intimité causée par des échanges réduits à la logistique du quotidien et la difficulté d'engager des conversations vulnérables et profondes.",
  'prod-004': "L'anxiété d'approche lors des premières rencontres et le recours contre-productif à des scripts de séduction artificiels qui détruisent la confiance réciproque."
};

for (const [id, prob] of Object.entries(problems)) {
  const target = `"id": "${id}",`;
  if (html.includes(target) && !html.includes(`"problem": "${prob}"`)) {
    html = html.replace(target, `${target}\n    "problem": "${prob}",`);
  }
}

// 2. Add editable Problem field in renderSaas()
if (!html.includes('id="prob-${prod.id}"')) {
  html = html.replace(
    `<div class="form-group" style="margin-bottom: 16px;">
              <label>Job to be done (Mission & Promesse du Produit)</label>`,
    `<div class="form-group" style="margin-bottom: 16px;">
              <label>Le Problème (Friction relationnelle ou problème utilisateur initial)</label>
              <textarea rows="2" id="prob-\${prod.id}">\${prod.problem || ''}</textarea>
            </div>

            <div class="form-group" style="margin-bottom: 16px;">
              <label>Job to be done (Mission & Promesse du Produit)</label>`
  );
}

// 3. Save problem in saveSaas()
if (!html.includes("document.getElementById('prob-' + id)")) {
  html = html.replace(
    `prod.jtbd = document.getElementById('jtbd-' + id).value.trim();`,
    `prod.problem = document.getElementById('prob-' + id) ? document.getElementById('prob-' + id).value.trim() : (prod.problem || '');
      prod.jtbd = document.getElementById('jtbd-' + id).value.trim();`
  );
}

// 4. Add newProblem in create form
if (!html.includes('id="newProblem"')) {
  html = html.replace(
    `<div class="form-group" style="margin-bottom: 16px;">
            <label>Job to be done (Mission & Promesse) *</label>`,
    `<div class="form-group" style="margin-bottom: 16px;">
            <label>Le Problème (Friction relationnelle ou problème utilisateur initial) *</label>
            <textarea id="newProblem" rows="2" required placeholder="Décrivez le problème concret ou la souffrance vécue par l'utilisateur..."></textarea>
          </div>

          <div class="form-group" style="margin-bottom: 16px;">
            <label>Job to be done (Mission & Promesse) *</label>`
  );

  html = html.replace(
    `const jtbd = document.getElementById('newJtbd').value.trim();`,
    `const problem = document.getElementById('newProblem') ? document.getElementById('newProblem').value.trim() : '';
      const jtbd = document.getElementById('newJtbd').value.trim();`
  );

  html = html.replace(
    `jtbd,`,
    `problem,\n        jtbd,`
  );
}

fs.writeFileSync(studioHtmlPath, html, 'utf8');
fs.writeFileSync(publicStudioHtmlPath, html, 'utf8');
console.log('[OK] studio.html and public/studio.html updated with Problem fields.');
