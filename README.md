# DYAD — Human Relationship Intelligence Studio
## Front Office & Back Office (Venture Studio OS)

DYAD est un venture studio international créant, développant et opérant un portefeuille de produits numériques et logiciels dédiés à la science des relations humaines (psychologie, neurosciences, sociologie, intimité, dynamiques de couple).

---

### Architecture & Direction Artistique

- **Design System :**
  - Fond pur blanc : `#FFFFFF`
  - Typographie principale : `#171717` (noir profond)
  - Typographie secondaire : `#777777`
  - Séparateurs subtils : `#EAEAEA`
  - Surfaces légères : `#F7F7F7`
  - Accent minéral retenu : `#B6A18A`
- **Philosophie :** Minimalisme suisse, typographie éditoriale d'envergure, mise en page aérée, transitions discrètes.

---

### Front Office (Site Public)

Accessible à la racine `/` :
1. **Header :** Wordmark DYAD, navigation ancrée, CTA Contact, drawer responsive.
2. **Hero :** Titre institutionnel, baseline et visualisation cinétique de résonance dyadique en pur blanc/minéral.
3. **Le Studio :** Problématique de la fragmentation de l'information relationnelle et positionnement venture studio.
4. **Méthodologie :** Trois piliers (*Comprendre*, *Traduire*, *Construire*).
5. **Expertises :** 8 disciplines scientifiques et distinction rigoureuse des niveaux de preuve.
6. **Nos Produits :** Mockup iPhone noir ultra-réaliste en orientation portrait, captures statiques optimisées, Job to be done, 3 bénéfices clients concrets, omission stricte des valeurs business internes pour le public.
7. **Engagement Épistémique :** 6 niveaux de qualification de la connaissance.
8. **Journal :** Synthèses de recherche basées sur des sources académiques vérifiées (Gottman, Aron, Fisher, Illouz).
9. **Contact :** Formulaire de proposition de partenariat ou recherche.
10. **Footer :** Mentions, politique de données éthique et lien discret **« Studio »** ouvrant le back-office.

---

### Back Office (DYAD Studio OS)

Accessible via `/studio` :

- **Sécurité & Authentification :**
  - Protection des routes administratives via session HTTP-only chiffrée.
  - Connexion par lien magique / passkey studio (`dyad-admin-2026`).
  - Restriction aux adresses habilitées (`admin@dyad.studio`, etc.).
  - Jamais de clé `service-role` exposée côté client.
- **Tableau de Bord (`/studio`) :**
  - 4 métriques clés : Total produits, Produits publiés, Brouillons, Archivés.
  - Liste des derniers produits avec miniature iPhone compacte, statut et actions rapides.
- **Gestion des Produits (`/studio/products`) :**
  - Système CRUD complet : Création, Lecture, Modification, Suppression, Publication, Dépublication, Archivage.
  - Recherche instantanée par nom ou catégorie, filtrage par statut et tri (ordre, nom, date).
  - Réorganisation manuelle de l'ordre d'affichage (Monter / Descendre).
- **Création / Édition (`/studio/products/new` & `[id]/edit`) :**
  - Conception en 2 colonnes avec **mockup iPhone noir interactif en direct** à droite.
  - Champ 1 : Nom du produit (requis)
  - Champ 2 : URL du produit (validée)
  - Champ 3 : Job to be done (détaillé)
  - Champ 4 : **Trois valeurs business internes** (strictement confidentielles, jamais exposées publiquement)
  - Champ 5 : **Trois bénéfices clients concrets** (visibles sur le front-office)
  - Téléversement de capture par glisser-déposer ou sélection de presets studio.
- **Médiathèque (`/studio/media`) :**
  - Gestion des captures d'écrans mobiles au format 390 × 844 px.
  - Aperçu lightbox, copie d'URL, affichage du poids et suppression.
- **Paramètres (`/studio/settings`) :**
  - Compte administrateur actif, statut de la base de données (Supabase / local) et emails autorisés.

---

### Démarrage Rapide

```bash
cd "C:\Users\jerom\.gemini\antigravity\scratch\dyad"
npm run dev
```

- Site public : [http://localhost:3000](http://localhost:3000)
- Back-office Studio : [http://localhost:3000/studio](http://localhost:3000/studio)
  - Email : `admin@dyad.studio`
  - Clé d'accès : `dyad-admin-2026`
