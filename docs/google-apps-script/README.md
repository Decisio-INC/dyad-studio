# Dyad v3 — Synchronisation bidirectionnelle (onglet `Dyad` exclusif)

Le script [dyad-sync.gs](./dyad-sync.gs) permet au **Studio Back-Office** de créer, modifier, changer les **URL**, basculer `is_active` et enregistrer `screenshot_url` **uniquement** dans l’onglet **`Dyad` (`gid=1674239507`)** du tableur `1_S0WnJOXL6o8-Un7bVojPCSiq2XXiFSDQhmcGo6JNI8`.

Aucune autre feuille du classeur n’est jamais lue ni modifiée (vérification stricte `ALLOWED_TAB_NAME = "Dyad"` et `ALLOWED_GID = 1674239507`).

## Installation (2 minutes)
1. Ouvrir le Google Sheet **`1_S0WnJOXL6o8-Un7bVojPCSiq2XXiFSDQhmcGo6JNI8`**.
2. Aller dans **Extensions → Apps Script**, coller le contenu de `dyad-sync.gs`.
3. Aller dans **Paramètres du projet → Propriétés de script** et ajouter :
   - `DYAD_SECRET` : une chaîne aléatoire longue (ex. 32+ caractères).
4. Cliquer sur **Déployer → Nouveau déploiement → Application Web** :
   - *Exécuter en tant que :* **Moi**
   - *Qui a accès :* **Tout le monde**
5. Copier l’URL générée (`https://script.google.com/macros/s/.../exec`) et ajouter dans `.env.local` (et dans les variables d’environnement Vercel) :
   ```env
   DYAD_APPS_SCRIPT_URL=https://script.google.com/macros/s/.../exec
   DYAD_APPS_SCRIPT_SECRET=<même secret que DYAD_SECRET>
   STUDIO_ADMIN_KEY=<votre code/passkey admin Studio>
   STUDIO_SESSION_SECRET=<chaîne aléatoire 32+ caractères>
   ```
6. Redéployer sur Vercel. Le badge d’écriture du Studio passe automatiquement à **« Écriture live Google Sheets active »**.
