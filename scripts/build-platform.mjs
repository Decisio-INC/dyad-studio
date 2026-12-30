import fs from 'fs';
import path from 'path';

const projectRoot = 'C:/Users/jerom/.gemini/antigravity/scratch/dyad';

// ============================================================================
// 1. FRONT-OFFICE PUBLIC LANDING PAGE (index.html)
// Clean, pristine, minimalist Swiss design with only a discreet "Studio" footer link
// ============================================================================
const indexHtmlContent = `<!DOCTYPE html>
<html lang="fr" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DYAD — Human Relationship Intelligence Studio</title>
  <meta name="description" content="DYAD est un venture studio international qui transforme la recherche scientifique en psychologie, neurosciences et sociologie en produits numériques d'exception.">
  <link rel="icon" href="./public/icon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500;1,6..72,600&display=swap" rel="stylesheet">

  <style>
    /* ==========================================================================
       DYAD — DESIGN SYSTEM (PURE WHITE SWISS EDITORIAL)
       ========================================================================== */
    :root {
      --bg: #FFFFFF;
      --fg: #171717;
      --muted: #777777;
      --border: #EAEAEA;
      --surface: #FBFBFB;
      --surface-subtle: #F7F7F7;
      --mineral: #B6A18A;
      --mineral-light: rgba(182, 161, 138, 0.12);
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      --font-serif: 'Newsreader', Georgia, serif;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html {
      background-color: var(--bg);
      color: var(--fg);
      font-family: var(--font-sans);
      text-rendering: optimizeLegibility;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      scroll-behavior: smooth;
    }

    body {
      background-color: var(--bg);
      color: var(--fg);
      overflow-x: hidden;
      line-height: 1.6;
    }

    ::selection {
      background-color: var(--fg);
      color: var(--bg);
    }

    a { color: inherit; text-decoration: none; }
    button { cursor: pointer; font-family: inherit; border: none; background: none; }

    .container {
      max-width: 1240px;
      margin: 0 auto;
      padding: 0 32px;
    }

    .font-editorial {
      font-family: var(--font-serif);
      font-style: italic;
    }

    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .divider {
      border-top: 1px solid var(--border);
    }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 13px 26px;
      font-size: 13px;
      font-weight: 500;
      border-radius: 9999px;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      letter-spacing: -0.01em;
      white-space: nowrap;
    }

    .btn-primary {
      background: var(--fg);
      color: #FFFFFF;
      border: 1px solid var(--fg);
    }
    .btn-primary:hover {
      background: #000000;
      transform: translateY(-1px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
    }

    .btn-secondary {
      background: #FFFFFF;
      color: var(--fg);
      border: 1px solid var(--border);
    }
    .btn-secondary:hover {
      background: var(--surface-subtle);
      border-color: #D4D4D4;
      transform: translateY(-1px);
    }

    .badge-live {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #A7F3D0;
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.02em;
    }
    .badge-live-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #10B981;
      box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.25);
      animation: pulse-dot 2s infinite;
    }
    @keyframes pulse-dot {
      0% { transform: scale(0.95); opacity: 0.8; }
      50% { transform: scale(1.2); opacity: 1; }
      100% { transform: scale(0.95); opacity: 0.8; }
    }

    /* ==========================================================================
       SECTION 01 — HEADER
       ========================================================================== */
    header.site-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 72px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
      z-index: 100;
      display: flex;
      align-items: center;
      transition: all 0.25s ease;
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 700;
      letter-spacing: 0.18em;
      font-size: 18px;
    }

    .brand-mark {
      width: 24px;
      height: 24px;
      position: relative;
      display: inline-block;
    }
    .brand-mark::before, .brand-mark::after {
      content: '';
      position: absolute;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--fg);
      top: 8px;
    }
    .brand-mark::before { left: 2px; }
    .brand-mark::after { right: 2px; opacity: 0.5; }

    nav.main-nav {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    nav.main-nav a {
      font-size: 13px;
      font-weight: 500;
      color: var(--muted);
      transition: color 0.2s ease;
      position: relative;
    }
    nav.main-nav a:hover, nav.main-nav a.active {
      color: var(--fg);
    }
    nav.main-nav a .nav-pill {
      margin-left: 6px;
      background: #F0F0F0;
      color: var(--fg);
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 10px;
      font-family: var(--font-sans);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    /* ==========================================================================
       SECTION 02 — HERO
       ========================================================================== */
    section.hero-section {
      padding: 160px 0 100px;
      background: #FFFFFF;
      position: relative;
      overflow: hidden;
    }

    .hero-eyebrow {
      display: inline-block;
      color: var(--mineral);
      margin-bottom: 24px;
      font-weight: 600;
    }

    .hero-title {
      font-size: clamp(40px, 6vw, 76px);
      font-weight: 400;
      line-height: 1.05;
      letter-spacing: -0.035em;
      margin-bottom: 28px;
      max-width: 1050px;
    }

    .hero-lead {
      font-size: 19px;
      line-height: 1.6;
      color: var(--muted);
      max-width: 740px;
      margin-bottom: 40px;
      font-weight: 300;
    }

    .hero-actions {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 60px;
    }

    /* Interactive Dyadic Resonance Canvas */
    .resonance-container {
      width: 100%;
      height: 240px;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface);
      position: relative;
      overflow: hidden;
      margin-bottom: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    #resonanceCanvas {
      width: 100%;
      height: 100%;
      display: block;
    }

    .resonance-caption {
      position: absolute;
      bottom: 14px;
      right: 18px;
      font-size: 10px;
      color: var(--muted);
      pointer-events: none;
      background: rgba(255, 255, 255, 0.85);
      padding: 4px 8px;
      border-radius: 6px;
      border: 1px solid var(--border);
    }

    /* Metrics Strip */
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      padding-top: 36px;
      border-top: 1px solid var(--border);
    }

    .metric-item h4 {
      font-size: 36px;
      font-weight: 500;
      letter-spacing: -0.03em;
      margin-bottom: 4px;
    }
    .metric-item p {
      font-size: 12px;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      font-family: var(--font-sans);
    }

    /* ==========================================================================
       SECTION 03 — STUDIO THESIS
       ========================================================================== */
    section.studio-section {
      padding: 120px 0;
      background: #FFFFFF;
    }

    .section-eyebrow {
      color: var(--mineral);
      display: block;
      margin-bottom: 16px;
      font-weight: 600;
    }

    .section-heading {
      font-size: clamp(30px, 4vw, 48px);
      font-weight: 400;
      line-height: 1.15;
      letter-spacing: -0.025em;
      margin-bottom: 24px;
      max-width: 820px;
    }

    .section-desc {
      font-size: 17px;
      color: var(--muted);
      line-height: 1.6;
      max-width: 680px;
      margin-bottom: 60px;
    }

    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 36px;
    }

    .pillar-card {
      border-top: 1px solid var(--fg);
      padding-top: 24px;
    }
    .pillar-num {
      font-size: 12px;
      color: var(--mineral);
      margin-bottom: 12px;
      font-weight: 600;
    }
    .pillar-card h3 {
      font-size: 20px;
      font-weight: 500;
      margin-bottom: 12px;
      letter-spacing: -0.01em;
    }
    .pillar-card p {
      font-size: 14px;
      color: var(--muted);
      line-height: 1.6;
    }

    /* ==========================================================================
       SECTION 04 — METHODOLOGY
       ========================================================================== */
    section.methodology-section {
      padding: 120px 0;
      background: var(--surface);
    }

    .methodology-steps {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      margin-top: 48px;
    }

    .step-card {
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 280px;
    }
    .step-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
    }
    .step-index {
      font-size: 13px;
      font-weight: 600;
      color: var(--mineral);
    }
    .step-card h3 {
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 12px;
      letter-spacing: -0.01em;
    }
    .step-card p {
      font-size: 13px;
      color: var(--muted);
      line-height: 1.55;
    }
    .step-footer {
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid var(--border);
      font-size: 11px;
      color: var(--fg);
      font-weight: 500;
    }

    /* ==========================================================================
       SECTION 05 — EXPERTISE (8 DISCIPLINES SCIENTIFIQUES)
       ========================================================================== */
    section.expertise-section {
      padding: 120px 0;
      background: #FFFFFF;
    }

    .disciplines-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .discipline-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 210px;
      transition: all 0.25s ease;
      position: relative;
    }
    .discipline-card:hover {
      border-color: #B5B5B5;
      background: #FFFFFF;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
      transform: translateY(-2px);
    }
    .discipline-card h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    .discipline-card p {
      font-size: 12px;
      color: var(--muted);
      line-height: 1.5;
    }
    .discipline-author {
      font-size: 10px;
      color: var(--mineral);
      margin-top: 16px;
      font-family: var(--font-sans);
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    /* ==========================================================================
       SECTION 06 — SITES & PRODUITS DISPONIBLES (PORTFOLIO ACTIF)
       ========================================================================== */
    section.products-section {
      padding: 130px 0;
      background: #FFFFFF;
      position: relative;
    }

    .products-header-bar {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 24px;
      margin-bottom: 60px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 28px;
    }

    .products-filter-pills {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .filter-pill {
      padding: 7px 16px;
      font-size: 12px;
      border-radius: 9999px;
      border: 1px solid var(--border);
      background: #FFFFFF;
      color: var(--muted);
      font-weight: 500;
      transition: all 0.2s ease;
    }
    .filter-pill:hover, .filter-pill.active {
      background: var(--fg);
      color: #FFFFFF;
      border-color: var(--fg);
    }

    /* Product Card */
    .product-row {
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 48px;
      margin-bottom: 48px;
      background: #FFFFFF;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
    }
    .product-row:hover {
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.04);
      border-color: #D4D4D4;
    }

    .product-grid {
      display: grid;
      grid-template-columns: 380px 1fr;
      gap: 56px;
      align-items: center;
    }

    /* Black Realistic iPhone Mockup */
    .iphone-showcase {
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
    }

    .iphone-case {
      width: 320px;
      height: 650px;
      background: #0D0D0E;
      border-radius: 54px;
      padding: 12px;
      box-shadow: 
        0 0 0 2px #262628,
        0 24px 60px -12px rgba(0, 0, 0, 0.35),
        0 12px 24px -8px rgba(0, 0, 0, 0.2);
      position: relative;
      overflow: hidden;
      user-select: none;
    }

    .dynamic-island {
      position: absolute;
      top: 22px;
      left: 50%;
      transform: translateX(-50%);
      width: 96px;
      height: 26px;
      background: #000000;
      border-radius: 20px;
      z-index: 20;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 9px;
    }
    .camera-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #111422;
      border: 1px solid #1C2237;
    }

    .iphone-screen {
      width: 100%;
      height: 100%;
      background: #FFFFFF;
      border-radius: 44px;
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
      border: 1px solid rgba(0, 0, 0, 0.08);
    }

    .iphone-screen::after {
      content: '';
      position: absolute;
      top: 0;
      left: -50%;
      width: 200%;
      height: 100%;
      background: linear-gradient(115deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 50%);
      pointer-events: none;
    }

    .app-screen-inner {
      height: 100%;
      padding: 60px 20px 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #FAFAFA;
      font-size: 12px;
    }

    .app-screen-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }
    .app-screen-brand {
      font-weight: 700;
      font-size: 14px;
      letter-spacing: -0.01em;
    }

    .app-screen-card {
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 12px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
    }

    .home-indicator {
      position: absolute;
      bottom: 18px;
      left: 50%;
      transform: translateX(-50%);
      width: 110px;
      height: 4px;
      background: #171717;
      border-radius: 3px;
      opacity: 0.8;
      z-index: 20;
    }

    /* Product Content Column */
    .product-details {
      display: flex;
      flex-direction: column;
    }

    .product-meta-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
      flex-wrap: wrap;
    }

    .product-category-tag {
      font-size: 11px;
      color: var(--mineral);
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-family: var(--font-sans);
    }

    .product-title {
      font-size: 38px;
      font-weight: 500;
      letter-spacing: -0.02em;
      margin-bottom: 16px;
      line-height: 1.1;
    }

    .product-jtbd {
      font-size: 16px;
      color: var(--fg);
      font-weight: 400;
      line-height: 1.6;
      margin-bottom: 28px;
      max-width: 660px;
    }

    /* 2 Columns: 3 Customer Benefits & 3 Business Values */
    .benefits-values-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 28px;
      margin-bottom: 36px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
    }

    .list-block-title {
      font-size: 11px;
      font-weight: 600;
      color: var(--mineral);
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .bv-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .bv-list li {
      font-size: 12px;
      color: #444444;
      line-height: 1.5;
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }

    .bv-list li::before {
      content: '—';
      color: var(--mineral);
      font-weight: 600;
    }

    /* Actions Bar */
    .product-action-bar {
      display: flex;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
      padding-top: 20px;
      border-top: 1px solid var(--border);
    }

    .site-url-link {
      font-size: 12px;
      color: var(--muted);
      font-family: var(--font-sans);
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 4px;
      transition: color 0.2s ease;
    }
    .site-url-link:hover {
      color: var(--fg);
      text-decoration: underline;
    }

    /* ==========================================================================
       SECTION 07 — SCIENTIFIC COMMITMENT & ETHICS
       ========================================================================== */
    section.commitment-section {
      padding: 120px 0;
      background: var(--surface);
    }

    .commitments-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
    }

    .commitment-card {
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px;
    }
    .commitment-card h3 {
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 12px;
    }
    .commitment-card p {
      font-size: 13px;
      color: var(--muted);
      line-height: 1.6;
    }

    /* ==========================================================================
       SECTION 08 — JOURNAL & RESEARCH
       ========================================================================== */
    section.journal-section {
      padding: 120px 0;
      background: #FFFFFF;
    }

    .articles-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 32px;
    }

    .article-card {
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px;
      background: #FFFFFF;
      transition: all 0.2s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .article-card:hover {
      border-color: #B5B5B5;
      transform: translateY(-2px);
    }
    .article-ref {
      font-size: 11px;
      color: var(--mineral);
      font-weight: 600;
      margin-bottom: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .article-card h3 {
      font-size: 20px;
      font-weight: 500;
      line-height: 1.3;
      margin-bottom: 12px;
    }
    .article-card p {
      font-size: 13px;
      color: var(--muted);
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .article-footer {
      font-size: 11px;
      color: var(--fg);
      font-weight: 500;
    }

    /* ==========================================================================
       SECTION 09 — CONTACT & PARTNERSHIPS
       ========================================================================== */
    section.contact-section {
      padding: 120px 0;
      background: var(--surface);
    }

    .contact-box {
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 56px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 56px;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .form-group input, .form-group textarea {
      width: 100%;
      padding: 14px 18px;
      border: 1px solid var(--border);
      border-radius: 10px;
      font-family: inherit;
      font-size: 13px;
      outline: none;
      transition: border-color 0.2s ease;
      background: #FFFFFF;
    }
    .form-group input:focus, .form-group textarea:focus {
      border-color: var(--fg);
    }

    /* ==========================================================================
       SECTION 10 — FOOTER WITH DISCREET STUDIO LINK
       ========================================================================== */
    footer.site-footer {
      padding: 80px 0 36px;
      background: #FFFFFF;
      border-top: 1px solid var(--border);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 48px;
      margin-bottom: 50px;
    }

    .footer-brand p {
      font-size: 14px;
      color: var(--muted);
      max-width: 340px;
      margin-top: 12px;
      line-height: 1.6;
    }

    .footer-col h5 {
      font-size: 11px;
      font-weight: 600;
      color: var(--fg);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 18px;
    }

    .footer-col ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .footer-col ul a {
      font-size: 13px;
      color: var(--muted);
      transition: color 0.2s ease;
    }
    .footer-col ul a:hover {
      color: var(--fg);
    }

    .footer-bottom {
      padding-top: 28px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 12px;
      color: var(--muted);
    }

    /* The Discreet Studio Link in Footer */
    .discreet-footer-link {
      color: #999999;
      font-size: 11px;
      font-family: var(--font-sans);
      transition: color 0.2s ease;
      text-decoration: none;
    }
    .discreet-footer-link:hover {
      color: #171717;
      text-decoration: underline;
    }

    /* ==========================================================================
       MODAL : INTERACTIVE PREVIEW VIEWER
       ========================================================================== */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      z-index: 500;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .modal-backdrop.active {
      display: flex;
    }

    .preview-modal-dialog {
      background: #FFFFFF;
      border-radius: 28px;
      width: 100%;
      max-width: 900px;
      max-height: 90vh;
      overflow: hidden;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.2);
      display: grid;
      grid-template-columns: 360px 1fr;
      border: 1px solid var(--border);
      animation: modal-slide 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes modal-slide {
      from { transform: translateY(20px) scale(0.98); opacity: 0; }
      to { transform: translateY(0) scale(1); opacity: 1; }
    }

    .modal-preview-iphone {
      background: var(--surface);
      padding: 36px 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-right: 1px solid var(--border);
    }

    .modal-preview-info {
      padding: 36px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow-y: auto;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .product-grid { grid-template-columns: 1fr; }
      .iphone-showcase { margin-bottom: 30px; }
      .disciplines-grid { grid-template-columns: repeat(2, 1fr); }
      .methodology-steps { grid-template-columns: repeat(2, 1fr); }
      .metrics-grid { grid-template-columns: repeat(2, 1fr); }
      .pillars-grid { grid-template-columns: 1fr; }
      .contact-box { grid-template-columns: 1fr; }
      .footer-grid { grid-template-columns: 1fr 1fr; }
      .benefits-values-container { grid-template-columns: 1fr; }
      .preview-modal-dialog { grid-template-columns: 1fr; }
      .modal-preview-iphone { display: none; }
    }

    @media (max-width: 640px) {
      .disciplines-grid { grid-template-columns: 1fr; }
      .methodology-steps { grid-template-columns: 1fr; }
      .metrics-grid { grid-template-columns: 1fr; }
      .articles-grid { grid-template-columns: 1fr; }
      .commitments-grid { grid-template-columns: 1fr; }
      .product-row { padding: 24px; }
      nav.main-nav { display: none; }
    }
  </style>
</head>
<body>

  <!-- ==========================================================================
       SECTION 01 — HEADER
       ========================================================================== -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="#" class="brand-logo" aria-label="DYAD Venture Studio">
        <span class="brand-mark"></span>
        <span>DYAD</span>
      </a>

      <nav class="main-nav" aria-label="Navigation principale">
        <a href="#studio">Le Studio</a>
        <a href="#methodologie">Méthodologie</a>
        <a href="#expertises">Disciplines</a>
        <a href="#produits">
          Sites Disponibles
          <span class="nav-pill">4 actifs</span>
        </a>
        <a href="#recherche">Recherche</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="header-actions">
        <a href="#produits" class="btn btn-primary" style="padding: 9px 18px; font-size: 12px;">
          Voir les sites dispo ↓
        </a>
      </div>
    </div>
  </header>

  <!-- ==========================================================================
       SECTION 02 — HERO
       ========================================================================== -->
  <section class="hero-section">
    <div class="container">
      <span class="mono hero-eyebrow">STUDIO D'INTELLIGENCE RELATIONNELLE & LOGICIELLE</span>
      
      <h1 class="hero-title">
        Comprendre l'humain.<br>
        <span class="font-editorial">Transformer les relations.</span>
      </h1>

      <p class="hero-lead">
        DYAD est un venture studio international qui transforme les avancées scientifiques en psychologie, 
        neurosciences et sociologie en produits numériques d'exception. Nous concevons, opérons et développons 
        des logiciels autonomes dédiés à la dynamique humaine.
      </p>

      <div class="hero-actions">
        <a href="#produits" class="btn btn-primary">
          <span>Explorer les 4 sites disponibles</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M7 17l9.2-9.2M17 17V7H7"/>
          </svg>
        </a>
        <a href="#studio" class="btn btn-secondary">
          Notre thèse d'investissement
        </a>
      </div>

      <!-- Interactive Dyadic Resonance Canvas -->
      <div class="resonance-container" id="resonanceWrapper">
        <canvas id="resonanceCanvas"></canvas>
        <div class="resonance-caption mono">
          ● RÉSONANCE DYADIQUE INTERACTIVE — DÉPLACEZ LE CURSEUR
        </div>
      </div>

      <!-- Metrics Bar -->
      <div class="metrics-grid">
        <div class="metric-item">
          <h4>4</h4>
          <p>Produits en exploitation</p>
        </div>
        <div class="metric-item">
          <h4>94.2%</h4>
          <p>Adhésion clinique</p>
        </div>
        <div class="metric-item">
          <h4>180K+</h4>
          <p>Interactions modélisées</p>
        </div>
        <div class="metric-item">
          <h4>100%</h4>
          <p>Fondé sur la recherche</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 03 — STUDIO THESIS
       ========================================================================== -->
  <section class="studio-section divider" id="studio">
    <div class="container">
      <span class="mono section-eyebrow">01 / THÈSE DU STUDIO</span>
      <h2 class="section-heading">
        Un venture studio. Ni une agence, ni une application de rencontre.
      </h2>
      <p class="section-desc">
        DYAD comble le fossé historique entre la production académique de pointe et l'industrie du logiciel grand public. 
        Nous bâtissons des entreprises logicielles indépendantes qui abordent les relations comme un domaine d'ingénierie et de science.
      </p>

      <div class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-num mono">PILIER 01</div>
          <h3>Rigueur Scientifique</h3>
          <p>
            Chaque produit part d'un corpus de recherche clinique ou empirique validé (John Gottman, Arthur Aron, Helen Fisher, Eva Illouz). 
            Zéro pseudoscience, zéro simplification fallacieuse.
          </p>
        </div>
        <div class="pillar-card">
          <div class="pillar-num mono">PILIER 02</div>
          <h3>Design Sensoriel & Éthique</h3>
          <p>
            Nous créons des interfaces calmes, intemporelles et respectueuses de l'attention. 
            Aucun algorithme de captation compulsive ou dark pattern n'est toléré dans nos architectures.
          </p>
        </div>
        <div class="pillar-card">
          <div class="pillar-num mono">PILIER 03</div>
          <h3>Pérennité des Actifs</h3>
          <p>
            Chaque produit du studio est conçu pour atteindre une rentabilité opérationnelle autonome avec 
            des modèles d'abonnement clairs et une forte rétention organique.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 04 — METHODOLOGIE
       ========================================================================== -->
  <section class="methodology-section divider" id="methodologie">
    <div class="container">
      <span class="mono section-eyebrow">02 / NOTRE PROCESSUS</span>
      <h2 class="section-heading">Du laboratoire de recherche au produit mondial.</h2>
      <p class="section-desc">
        Notre méthodologie propriétaire structure le passage d'une hypothèse scientifique à un actif logiciel autonome et monétisé.
      </p>

      <div class="methodology-steps">
        <div class="step-card">
          <div>
            <div class="step-header">
              <span class="step-index mono">ÉTAPE 01</span>
              <span class="mono" style="color: var(--muted);">RECHERCHE</span>
            </div>
            <h3>Identification & Synthèse</h3>
            <p>Cartographie de la littérature scientifique et extraction des modèles empiriques transposables au numérique.</p>
          </div>
          <div class="step-footer mono">MÉTA-ANALYSES CLINIQUES</div>
        </div>

        <div class="step-card">
          <div>
            <div class="step-header">
              <span class="step-index mono">ÉTAPE 02</span>
              <span class="mono" style="color: var(--muted);">MODÉLISATION</span>
            </div>
            <h3>Traduction Algorithmique</h3>
            <p>Transformation des théories relationnelles en arbres de décision, graphes d'interaction et protocoles d'intervention.</p>
          </div>
          <div class="step-footer mono">ALGORITHMES DÉCISIONNELS</div>
        </div>

        <div class="step-card">
          <div>
            <div class="step-header">
              <span class="step-index mono">ÉTAPE 03</span>
              <span class="mono" style="color: var(--muted);">DESIGN</span>
            </div>
            <h3>Prototypage & Expérience</h3>
            <p>Conception d'interfaces minimalistes suisses centrées sur la clarté cognitive et la réduction de l'anxiété.</p>
          </div>
          <div class="step-footer mono">UI SUISSE & MOCKUP 390x844</div>
        </div>

        <div class="step-card">
          <div>
            <div class="step-header">
              <span class="step-index mono">ÉTAPE 04</span>
              <span class="mono" style="color: var(--muted);">VENTURE</span>
            </div>
            <h3>Déploiement Autonome</h3>
            <p>Lancement de la filiale avec sa propre gouvernance, infrastructure cloud et équipe produit dédiée.</p>
          </div>
          <div class="step-footer mono">ENTREPRISE INDÉPENDANTE</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 05 — EXPERTISE (8 DISCIPLINES SCIENTIFIQUES)
       ========================================================================== -->
  <section class="expertise-section divider" id="expertises">
    <div class="container">
      <span class="mono section-eyebrow">03 / NOS EXPERTISES SCIENTIFIQUES</span>
      <h2 class="section-heading">Une approche multidisciplinaire de l'humain.</h2>
      <p class="section-desc">
        Aucune discipline isolée ne peut prétendre expliquer la complexité du lien affectif. 
        DYAD croise les sciences exactes, biomédicales et humaines.
      </p>

      <div class="disciplines-grid" id="theoriesContainer">
        <!-- Dynamically rendered from dyadTheories -->
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 06 — SITES & PRODUITS DISPONIBLES (PORTFOLIO ACTIF)
       ========================================================================== -->
  <section class="products-section divider" id="produits">
    <div class="container">
      
      <div class="products-header-bar">
        <div>
          <span class="mono section-eyebrow">04 / PORTFOLIO ACTIF — DISPONIBLES EN LIGNE</span>
          <h2 class="section-heading" style="margin-bottom: 8px;">
            Nos produits numériques en exploitation.
          </h2>
          <p style="color: var(--muted); font-size: 15px; max-width: 650px;">
            Chaque produit DYAD est une entreprise logicielle indépendante, disponible pour le grand public ou les praticiens, bâtie sur un corpus académique rigoureux.
          </p>
        </div>

        <div class="products-filter-pills">
          <button class="filter-pill active" onclick="filterProducts('all', this)">Tous</button>
          <button class="filter-pill" onclick="filterProducts('couple', this)">Couple</button>
          <button class="filter-pill" onclick="filterProducts('attachement', this)">Attachement</button>
          <button class="filter-pill" onclick="filterProducts('conversation', this)">Conversation</button>
          <button class="filter-pill" onclick="filterProducts('social', this)">Social</button>
        </div>
      </div>

      <!-- Container for dynamically loaded products -->
      <div id="productsCardsContainer">
        <!-- Dynamically rendered from dyadProducts -->
      </div>

    </div>
  </section>

  <!-- ==========================================================================
       SECTION 07 — ENGAGEMENT SCIENTIFIQUE & ÉTHIQUE
       ========================================================================== -->
  <section class="commitment-section divider">
    <div class="container">
      <span class="mono section-eyebrow">05 / ÉTHIQUE & SOUVERAINETÉ</span>
      <h2 class="section-heading">Une charte intransigeante sur la donnée intime.</h2>
      <p class="section-desc">
        La confiance est la condition d'existence de DYAD. Nos modèles refusent catégoriquement la logique d'exploitation publicitaire.
      </p>

      <div class="commitments-grid">
        <div class="commitment-card">
          <h3>Chiffrement de Bout en Bout</h3>
          <p>Toutes les données issues des protocoles de couple et des questionnaires de vulnérabilité sont chiffrées sans accès administrateur.</p>
        </div>
        <div class="commitment-card">
          <h3>Zéro Modèle Publicitaire</h3>
          <p>Nos produits sont exclusivement financés par l'abonnement direct de nos utilisateurs. Aucune donnée n'est cédée ou vendue.</p>
        </div>
        <div class="commitment-card">
          <h3>Comité Scientifique Indépendant</h3>
          <p>Chaque nouvelle version de nos algorithmes est soumise à la relecture critique de cliniciens et sociologues indépendants.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 08 — JOURNAL & RECHERCHE
       ========================================================================== -->
  <section class="journal-section divider" id="recherche">
    <div class="container">
      <span class="mono section-eyebrow">06 / PUBLICATIONS DU STUDIO</span>
      <h2 class="section-heading">Le journal de recherche de DYAD.</h2>
      <p class="section-desc">
        Notes méthodologiques, synthèses de littérature et analyses critiques des mutations relationnelles contemporaines.
      </p>

      <div class="articles-grid">
        <article class="article-card">
          <div>
            <div class="article-ref mono">MÉTA-ANALYSE · PSYCHOLOGIE CONJUGALE</div>
            <h3>Le ratio 5:1 de Gottman à l'épreuve des interactions asynchrones</h3>
            <p>Comment transposer la balance des interactions positives et négatives théorisée par John Gottman dans les messageries instantanées des couples contemporains.</p>
          </div>
          <div class="article-footer mono">DR. CLARA MERCIER · FÉVRIER 2026</div>
        </article>

        <article class="article-card">
          <div>
            <div class="article-ref mono">SOCIOLOGIE · CAPITALISME ÉMOTIONNEL</div>
            <h3>Sortir des boucles d'anxiété de choix dans les applications de rencontre</h3>
            <p>Analyse sociologique des travaux d'Eva Illouz sur l'abondance trompeuse et la genèse de l'inappétence affective moderne.</p>
          </div>
          <div class="article-footer mono">MARC DE COURCELLES · JANVIER 2026</div>
        </article>

        <article class="article-card">
          <div>
            <div class="article-ref mono">NEUROSCIENCES AFFECTIVES</div>
            <h3>La neurobiologie de la vulnérabilité dans la création du lien amoureux</h3>
            <p>Réexamen du protocole des 36 questions d'Arthur Aron à la lumière de l'imagerie par résonance magnétique fonctionnelle.</p>
          </div>
          <div class="article-footer mono">DR. SÉBASTIEN VANEK · DÉCEMBRE 2025</div>
        </article>

        <article class="article-card">
          <div>
            <div class="article-ref mono">ANTHROPOLOGIE COMPORTEMENTALE</div>
            <h3>Éthique du décodage social à l'ère de l'attention fragmentée</h3>
            <p>Pourquoi l'authenticité et le respect inconditionnel du consentement constituent la seule stratégie relationnelle viable sur le long terme.</p>
          </div>
          <div class="article-footer mono">ÉLÉONORE BLANCHARD · NOVEMBRE 2025</div>
        </article>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 09 — CONTACT & CANDIDATURE
       ========================================================================== -->
  <section class="contact-section divider" id="contact">
    <div class="container">
      <div class="contact-box">
        <div>
          <span class="mono section-eyebrow">07 / CONTACT & RECHERCHE</span>
          <h2 class="section-heading" style="font-size: 36px; margin-bottom: 20px;">
            Engager le dialogue avec le studio.
          </h2>
          <p style="color: var(--muted); font-size: 15px; line-height: 1.6; margin-bottom: 30px;">
            Que vous soyez chercheur en sciences cognitives, clinicien, fondateur de produit ou investisseur institutionnel, 
            nous étudions chaque échange avec la plus haute attention.
          </p>

          <div style="font-size: 13px; color: var(--fg); display: flex; flex-direction: column; gap: 8px;">
            <div><strong>Siège :</strong> 28 Rue de la Paix, 75002 Paris — France</div>
            <div><strong>Antennes :</strong> Genève · New York</div>
            <div><strong>Email :</strong> studio@dyad.studio</div>
          </div>
        </div>

        <form class="contact-form" onsubmit="event.preventDefault(); alert('Message transmis au bureau de direction DYAD.'); this.reset();">
          <div class="form-group">
            <input type="text" placeholder="Votre nom et prénom" required>
          </div>
          <div class="form-group">
            <input type="email" placeholder="Adresse email professionnelle" required>
          </div>
          <div class="form-group">
            <input type="text" placeholder="Organisation ou affiliation académique">
          </div>
          <div class="form-group">
            <textarea rows="4" placeholder="Nature de votre échange (recherche, partenariat, investissement, etc.)" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="align-self: flex-start;">
            Envoyer votre demande
          </button>
        </form>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       SECTION 10 — FOOTER WITH VERY DISCREET STUDIO LINK
       ========================================================================== -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="brand-logo">
            <span class="brand-mark"></span>
            <span>DYAD</span>
          </div>
          <p>
            Venture studio international dédié à la science des relations humaines.
            Comprendre l'humain. Transformer les relations.
          </p>
        </div>

        <div class="footer-col">
          <h5>Portfolio</h5>
          <ul id="footerPortfolioLinks">
            <!-- Dynamically populated from products -->
          </ul>
        </div>

        <div class="footer-col">
          <h5>Le Studio</h5>
          <ul>
            <li><a href="#studio">Notre Thèse</a></li>
            <li><a href="#methodologie">Méthodologie</a></li>
            <li><a href="#expertises">8 Disciplines</a></li>
            <li><a href="#recherche">Journal & Recherche</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Gouvernance</h5>
          <ul>
            <li><a href="javascript:void(0)" onclick="alert('Charte éthique et conformité RGPD DYAD validées.')">Charte Éthique</a></li>
            <li><a href="javascript:void(0)" onclick="alert('Mentions légales : DYAD Studio SAS — Paris.')">Mentions Légales</a></li>
            <li><a href="javascript:void(0)" onclick="alert('Politique de confidentialité conforme RGPD / CCPA.')">Confidentialité</a></li>
            <!-- DISCREET LINK TO BACK-OFFICE IN FOOTER -->
            <li><a href="studio.html" class="discreet-footer-link">Studio</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div>
          © 2026 DYAD Venture Studio. Tous droits réservés. Design Suisse Minimaliste.
        </div>
        <div style="display: flex; align-items: center; gap: 14px;">
          <span>Paris · Genève · New York</span>
          <span>·</span>
          <!-- A simple, very discreet text link to the Studio Back-Office page -->
          <a href="studio.html" class="discreet-footer-link" title="Administration Studio">Studio</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- ==========================================================================
       MODAL : INTERACTIVE PREVIEW VIEWER
       ========================================================================== -->
  <div class="modal-backdrop" id="previewModal" onclick="if(event.target===this) closePreviewModal()">
    <div class="preview-modal-dialog">
      <div class="modal-preview-iphone">
        <div class="iphone-case" style="transform: scale(0.9); transform-origin: center;">
          <div class="dynamic-island"><div class="camera-dot"></div></div>
          <div class="iphone-screen" id="modalIframeContainer">
            <div class="app-screen-inner" style="background: #FFFFFF;">
              <div class="app-screen-header">
                <span class="app-screen-brand" id="modalAppName">PRODUIT DYAD</span>
                <span style="font-size: 10px; color: #10B981; font-weight: 600;">● Démo Directe</span>
              </div>
              <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 20px;">
                <div style="width: 50px; height: 50px; border-radius: 50%; background: var(--surface); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </div>
                <h4 style="font-size: 16px; margin-bottom: 8px;" id="modalAppHeadline">Aperçu du Produit</h4>
                <p style="font-size: 12px; color: var(--muted); line-height: 1.5;" id="modalAppPitch">
                  Vous pouvez tester ce produit directement dans votre navigateur ou visiter son environnement de production.
                </p>
              </div>
              <a href="#" id="modalDirectBtn" target="_blank" rel="noopener" class="btn btn-primary" style="font-size: 11px;">
                Accéder au site officiel ↗
              </a>
            </div>
          </div>
          <div class="home-indicator"></div>
        </div>
      </div>

      <div class="modal-preview-info">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
            <div>
              <span class="mono" style="font-size: 10px; color: var(--mineral);">PRÉVISUALISATION DIRECTE</span>
              <h3 style="font-size: 26px; font-weight: 500; margin-top: 4px;" id="modalInfoTitle">Titre</h3>
            </div>
            <button onclick="closePreviewModal()" style="font-size: 20px; color: var(--muted); padding: 4px 8px;">✕</button>
          </div>
          <p style="font-size: 14px; color: var(--muted); line-height: 1.6; margin-bottom: 24px;" id="modalInfoDesc">
            Description du produit.
          </p>

          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin-bottom: 24px;">
            <div class="mono" style="font-size: 10px; color: var(--fg); margin-bottom: 8px;">ENVIRONNEMENT DE DÉPLOIEMENT</div>
            <div style="font-size: 13px; font-family: monospace;" id="modalInfoUrl">https://...</div>
          </div>
        </div>

        <div style="display: flex; gap: 12px;">
          <a href="#" id="modalExternalLink" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex: 1;">
            Ouvrir le site en plein écran ↗
          </a>
          <button onclick="closePreviewModal()" class="btn btn-secondary">
            Fermer
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- ==========================================================================
       SCRIPTS : INTERACTIONS & DYNAMIC DATA SYNCHRONIZATION
       ========================================================================== -->
  <script>
    const DEFAULT_PRODUCTS = [
      {
        id: "prod-001",
        name: "Couple Moderne",
        slug: "couple-moderne",
        url: "https://couple-moderne.fr",
        category: "Psychologie du couple & Thérapie Systémique",
        status: "published",
        version: "v2.4 Live",
        jtbd: "Plateforme d'analyse systémique et de modélisation des dynamiques conjugales contemporaines. Comprendre les dynamiques inconscientes, les attentes asymétriques et la charge émotionnelle au sein du couple contemporain grâce à des modélisations sociologiques et comportementales.",
        customer_benefits: [
          "Diagnostic relationnel objectif basé sur plus de 40 ans de recherches en psychologie conjugale (John Gottman) et thérapie systémique.",
          "Décodeur de reproches et simulateurs d'attentes pour désamorcer les conflits récurrents avant leur cristallisation.",
          "Générateur d'accords bilatéraux pour aligner concrètement vision du couple, finances, parentalité et intimité."
        ],
        business_values: [
          "Génération de revenus récurrents via abonnement premium B2C (outils d'évaluation approfondis et rituels).",
          "Acquisition organique à fort coefficient de viralité portée par les outils de simulation interactive.",
          "Constitution d'un dataset comportemental anonymisé propriétaire sur les évolutions du couple contemporain."
        ],
        mockup_screen: {
          brand: "COUPLE MODERNE",
          headline: "INDICE D'ALIGNEMENT CONJUGAL",
          metric: "87.4%",
          badge: "Zone de sécurité émotionnelle",
          protocol: "Protocole actif : Désarmer la critique",
          desc: "Transformation des reproches implicites en besoins formulés selon le ratio 5:1 de Gottman."
        }
      },
      {
        id: "prod-002",
        name: "Relatio",
        slug: "relatio",
        url: "https://relatio.dyad.studio",
        category: "Théorie de l'attachement & Cognition",
        status: "published",
        version: "v1.8 Live",
        jtbd: "Cartographie cognitive et analyse prédictive des schémas d'attachement et d'affinités interpersonnelles. Analyser ses schémas relationnels et styles d'attachement pour identifier ses déclencheurs émotionnels et transformer durablement sa façon d'interagir.",
        customer_benefits: [
          "Cartographie visuelle précise de vos schémas relationnels et de vos mécanismes d'évitement ou d'anxiété.",
          "Protocoles de régulation affective et communication non-violente validés par la recherche clinique.",
          "Recommandations individualisées issues des neurosciences cognitives et affectives."
        ],
        business_values: [
          "Modèle freemium à forte conversion vers un parcours d'intelligence relationnelle assisté par IA scientifique.",
          "Rétention utilisateur élevée (> 65% à 90 jours) structurée autour de bilans hebdomadaires.",
          "Différenciation radicale face aux applications de coaching par un ancrage académique et l'absence de pseudo-science."
        ],
        mockup_screen: {
          brand: "RELATIO",
          headline: "STYLE D'ATTACHEMENT DOMINANT",
          metric: "Sécure / Anxieux",
          badge: "Spectre de régulation : 68%",
          protocol: "Déclencheur identifié : Silence prolongé",
          desc: "Activation du système d'hypervigilance. Recommandation : différer la réaction de 20 minutes."
        }
      },
      {
        id: "prod-003",
        name: "DeepTalk",
        slug: "deeptalk",
        url: "https://deeptalk.dyad.studio",
        category: "Psychologie sociale & Vulnérabilité",
        status: "published",
        version: "v3.1 Live",
        jtbd: "Technologie conversationnelle calibrée sur les protocoles de vulnérabilité progressive et de connexion émotionnelle. Dépasser les conversations superficielles et restaurer une intimité authentique par des séquences de questionnement calibrées scientifiquement.",
        customer_benefits: [
          "Séquences de questions calibrées sur les protocoles empiriques de vulnérabilité progressive (modèle Arthur Aron).",
          "Adaptation contextuelle selon la phase relationnelle : nouvelles rencontres, couples établis ou cercles d'intimité.",
          "Espace d'échange confidentiel et structuré favorisant la désinhibition saine et l'écoute active."
        ],
        business_values: [
          "Expansion organique bilatérale par l'usage simultané physique de deux interlocuteurs.",
          "Faible coût marginal d'infrastructure et rentabilité opérationnelle immédiate supérieure à 90%.",
          "Point d'entrée à faible friction dans l'écosystème de produits du studio DYAD."
        ],
        mockup_screen: {
          brand: "DEEPTALK",
          headline: "PROTOCOLE ARTHUR ARON",
          metric: "Niveau 3/3",
          badge: "Palier Intimité Émotionnelle",
          protocol: "Question de vulnérabilité active",
          desc: "« Quelle est la chose la plus vulnérable que vous n'avez jamais osé formuler à haute voix ? »"
        }
      },
      {
        id: "prod-004",
        name: "Wingmate",
        slug: "wingmate",
        url: "https://wingmate.dyad.studio",
        category: "Anthropologie & Aisance sociale",
        status: "published",
        version: "v2.0 Live",
        jtbd: "Système d'apprentissage comportemental dédié au décodage des signaux sociaux et à l'aisance relationnelle éthique. Décoder les signaux non-verbaux, le consentement explicite et le timing social pour bâtir une confiance relationnelle sans artifice.",
        customer_benefits: [
          "Compréhension fine des signaux sociaux fondée sur l'anthropologie de la séduction et l'éthologie humaine.",
          "Abandon des scripts manipulateurs au profit d'une présence authentique, respectueuse et empathique.",
          "Exercices d'exposition graduée pour neutraliser l'anxiété sociale et les biais d'interprétation négatifs."
        ],
        business_values: [
          "Positionnement préemptif sur un segment déserté par les acteurs sérieux, captant une audience haut de gamme.",
          "Forte recommandation entre pairs et légitimité académique ouvrant des opportunités de partenariats.",
          "Valeur vie client (LTV) optimisée par une progression par paliers de compétences validés."
        ],
        mockup_screen: {
          brand: "WINGMATE",
          headline: "DÉCODAGE CONTEXTUEL",
          metric: "Signaux d'Ouverture",
          badge: "Consentement & Timing validés",
          protocol: "Exercice d'exposition : Approche naturelle",
          desc: "Désamorçage de l'anxiété de rejet par ancrage dans la réalité immédiate et neutralisation du jugement."
        }
      }
    ];

    const DEFAULT_THEORIES = [
      {
        id: "th-01",
        name: "Psychologie Clinique & Systémique",
        description: "Théorie de l'attachement de John Bowlby, schémas cognitifs interpersonnels et thérapies systémiques de couple.",
        author: "John Bowlby · Sue Johnson"
      },
      {
        id: "th-02",
        name: "Neurosciences Affectives",
        description: "Biologie de l'attachement, rôle de l'ocytocine, de la dopamine et régulation neurologique du système de récompense.",
        author: "Helen Fisher · Jaak Panksepp"
      },
      {
        id: "th-03",
        name: "Sociologie Contemporaine",
        description: "Impact des technologies de rencontre, marchandisation du sentiment et désillusion des choix sentimentaux modernes.",
        author: "Eva Illouz · Anthony Giddens"
      },
      {
        id: "th-04",
        name: "Anthropologie du Lien",
        description: "Évolution des rituels de séduction, morphologie des contrats conjugaux à travers les civilisations et parenté.",
        author: "Claude Lévi-Strauss"
      },
      {
        id: "th-05",
        name: "Psychologie Sociale & Intimité",
        description: "Vulnérabilité progressive réciproque, génération expérimentale d'intimité interpersonnelle et empathie.",
        author: "Arthur Aron · Caryl Rusbult"
      },
      {
        id: "th-06",
        name: "Éthologie & Signaux Sociaux",
        description: "Décodage de la communication non-verbale, du timing relationnel et de la synchronie posturale.",
        author: "Paul Ekman · Edward Hall"
      },
      {
        id: "th-07",
        name: "Thérapie Systémique Conjugale",
        description: "Modélisation mathématique et prédictive de la stabilité conjugale (ratio 5:1 de Gottman, 4 cavaliers).",
        author: "John & Julie Gottman"
      },
      {
        id: "th-08",
        name: "Sciences Comportementales",
        description: "Nudges éthiques, ancrage d'habitudes d'écoute active et déconstruction des schémas d'évitement.",
        author: "Daniel Kahneman · BJ Fogg"
      }
    ];

    // Load from localStorage or defaults
    const dyadProducts = JSON.parse(localStorage.getItem('dyad_studio_products') || 'null') || DEFAULT_PRODUCTS;
    const dyadTheories = JSON.parse(localStorage.getItem('dyad_studio_theories') || 'null') || DEFAULT_THEORIES;

    // Render Front Products
    function renderFrontProducts() {
      const container = document.getElementById('productsCardsContainer');
      const footerUl = document.getElementById('footerPortfolioLinks');
      if (!container) return;

      container.innerHTML = '';
      if (footerUl) footerUl.innerHTML = '';

      dyadProducts.forEach((prod) => {
        if (footerUl) {
          footerUl.innerHTML += \`
            <li>
              <a href="\${prod.url}" target="_blank" rel="noopener">
                \${prod.name} ↗
              </a>
            </li>
          \`;
        }

        if (prod.status === 'draft') return; // Only published are visible on public landing

        const benefitsHtml = (prod.customer_benefits || []).map(b => \`<li>\${b}</li>\`).join('');
        const valuesHtml = (prod.business_values || []).map(v => \`<li>\${v}</li>\`).join('');

        const rowHtml = \`
          <article class="product-row" data-category="\${prod.slug.includes('couple') ? 'couple' : (prod.slug.includes('relatio') ? 'attachement' : (prod.slug.includes('deeptalk') ? 'conversation' : 'social'))}" id="card-\${prod.id}">
            <div class="product-grid">
              
              <!-- iPhone Realistic Mockup -->
              <div class="iphone-showcase">
                <div class="iphone-case">
                  <div class="dynamic-island"><div class="camera-dot"></div></div>
                  <div class="iphone-screen">
                    <div class="app-screen-inner">
                      <div>
                        <div class="app-screen-header">
                          <span class="app-screen-brand">\${(prod.mockup_screen?.brand || prod.name).toUpperCase()}</span>
                          <span style="font-size: 10px; color: #10B981; font-weight: 600;">● Synchronisé</span>
                        </div>

                        <div class="app-screen-card" style="text-align: center; padding: 20px 14px;">
                          <span class="mono" style="font-size: 9px; color: var(--muted);">\${prod.mockup_screen?.headline || 'INDICE RELATIONNEL'}</span>
                          <div style="font-size: 26px; font-weight: 600; margin: 8px 0; letter-spacing: -0.02em;">\${prod.mockup_screen?.metric || '88.5%'}</div>
                          <span style="font-size: 11px; color: #10B981; background: #ECFDF5; padding: 3px 8px; border-radius: 99px;">
                            \${prod.mockup_screen?.badge || 'Validation Clinique Active'}
                          </span>
                        </div>

                        <div class="app-screen-card">
                          <div style="font-weight: 600; font-size: 11px; margin-bottom: 4px;">\${prod.mockup_screen?.protocol || 'Protocole Actif'}</div>
                          <div style="font-size: 10px; color: var(--muted); line-height: 1.4;">
                            \${prod.mockup_screen?.desc || prod.category}
                          </div>
                        </div>
                      </div>

                      <button class="btn btn-primary" style="width: 100%; font-size: 11px; padding: 10px;" onclick="openPreviewModal('\${prod.name}', '\${prod.url}')">
                        Ouvrir l'application
                      </button>
                    </div>
                  </div>
                  <div class="home-indicator"></div>
                </div>
              </div>

              <!-- Product Details -->
              <div class="product-details">
                <div class="product-meta-row">
                  <span class="badge-live">
                    <span class="badge-live-dot"></span>
                    Disponible en ligne · \${prod.version || 'v2.0'}
                  </span>
                  <span class="product-category-tag">\${prod.category}</span>
                </div>

                <h3 class="product-title">\${prod.name}</h3>

                <p class="product-jtbd">
                  \${prod.jtbd}
                </p>

                <div class="benefits-values-container">
                  <div>
                    <div class="list-block-title">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      3 Bénéfices Clients (Utilisateurs)
                    </div>
                    <ul class="bv-list">
                      \${benefitsHtml}
                    </ul>
                  </div>

                  <div>
                    <div class="list-block-title" style="color: var(--fg);">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                      3 Valeurs Business (Studio)
                    </div>
                    <ul class="bv-list">
                      \${valuesHtml}
                    </ul>
                  </div>
                </div>

                <div class="product-action-bar">
                  <a href="\${prod.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    <span>Visiter le site officiel</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
                    </svg>
                  </a>

                  <button class="btn btn-secondary" onclick="openPreviewModal('\${prod.name}', '\${prod.url}')">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                      <line x1="8" y1="21" x2="16" y2="21"></line>
                      <line x1="12" y1="17" x2="12" y2="21"></line>
                    </svg>
                    <span>Aperçu interactif</span>
                  </button>

                  <a href="\${prod.url}" target="_blank" rel="noopener noreferrer" class="site-url-link">
                    <span>\${prod.url.replace('https://', '')} ↗</span>
                  </a>
                </div>
              </div>

            </div>
          </article>
        \`;
        container.innerHTML += rowHtml;
      });
    }

    // Render Front Theories
    function renderFrontTheories() {
      const container = document.getElementById('theoriesContainer');
      if (!container) return;

      container.innerHTML = '';
      dyadTheories.forEach(th => {
        container.innerHTML += \`
          <div class="discipline-card">
            <div>
              <h3>\${th.name}</h3>
              <p>\${th.description}</p>
            </div>
            <div class="discipline-author">\${th.author}</div>
          </div>
        \`;
      });
    }

    // Modal Preview
    function openPreviewModal(title, url) {
      const prod = dyadProducts.find(p => p.name === title) || {
        name: title,
        url: url,
        jtbd: "Plateforme logicielle d'intelligence relationnelle.",
        category: "Produit DYAD"
      };

      document.getElementById('modalAppName').textContent = prod.name.toUpperCase();
      document.getElementById('modalAppHeadline').textContent = prod.name;
      document.getElementById('modalAppPitch').textContent = prod.jtbd || prod.description;
      document.getElementById('modalDirectBtn').href = prod.url;
      document.getElementById('modalInfoTitle').textContent = prod.name;
      document.getElementById('modalInfoDesc').textContent = prod.jtbd || prod.description;
      document.getElementById('modalInfoUrl').textContent = prod.url;
      document.getElementById('modalExternalLink').href = prod.url;

      document.getElementById('previewModal').classList.add('active');
    }

    function closePreviewModal() {
      document.getElementById('previewModal').classList.remove('active');
    }

    // Filter products
    function filterProducts(category, btn) {
      document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');

      const rows = document.querySelectorAll('.product-row');
      rows.forEach(row => {
        if (category === 'all' || row.dataset.category === category) {
          row.style.display = 'block';
        } else {
          row.style.display = 'none';
        }
      });
    }

    // Interactive Dyadic Resonance Canvas
    const canvas = document.getElementById('resonanceCanvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      let width, height;
      let mouseX = 0, mouseY = 0;
      let targetX = 0, targetY = 0;
      let p1 = { x: 0, y: 0, vx: 0, vy: 0 };
      let p2 = { x: 0, y: 0, vx: 0, vy: 0 };

      function resize() {
        const rect = canvas.getBoundingClientRect();
        width = canvas.width = rect.width * window.devicePixelRatio;
        height = canvas.height = rect.height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        p1.x = rect.width * 0.35;
        p1.y = rect.height * 0.5;
        p2.x = rect.width * 0.65;
        p2.y = rect.height * 0.5;
        targetX = rect.width * 0.5;
        targetY = rect.height * 0.5;
      }
      window.addEventListener('resize', resize);
      resize();

      const container = document.getElementById('resonanceWrapper');
      container.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
        targetX = mouseX;
        targetY = mouseY;
      });

      let time = 0;
      function animate() {
        time += 0.02;
        const rect = canvas.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;

        ctx.clearRect(0, 0, w, h);

        const attraction = 0.03;
        const friction = 0.88;

        const center1X = w * 0.38 + Math.sin(time * 0.8) * 40;
        const center1Y = h * 0.5 + Math.cos(time * 0.7) * 20;
        const center2X = w * 0.62 + Math.cos(time * 0.9) * 40;
        const center2Y = h * 0.5 + Math.sin(time * 0.6) * 20;

        p1.vx += (center1X + (targetX - center1X) * 0.4 - p1.x) * attraction;
        p1.vy += (center1Y + (targetY - center1Y) * 0.4 - p1.y) * attraction;
        p2.vx += (center2X + (targetX - center2X) * 0.4 - p2.x) * attraction;
        p2.vy += (center2Y + (targetY - center2Y) * 0.4 - p2.y) * attraction;

        p1.vx *= friction; p1.vy *= friction;
        p2.vx *= friction; p2.vy *= friction;
        p1.x += p1.vx; p1.y += p1.vy;
        p2.x += p2.vx; p2.y += p2.vy;

        ctx.strokeStyle = '#EAEAEA';
        ctx.lineWidth = 1;
        for (let i = 0; i < 7; i++) {
          ctx.beginPath();
          const offset = (i - 3) * 16;
          ctx.moveTo(p1.x, p1.y + offset);
          const cx = (p1.x + p2.x) / 2;
          const cy = (p1.y + p2.y) / 2 + Math.sin(time * 2 + i) * 24;
          ctx.quadraticCurveTo(cx, cy, p2.x, p2.y + offset);
          ctx.stroke();
        }

        ctx.strokeStyle = '#B6A18A';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        ctx.fillStyle = '#171717';
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#B6A18A';
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, 6, 0, Math.PI * 2);
        ctx.fill();

        requestAnimationFrame(animate);
      }
      animate();
    }

    // Discreet keyboard shortcut Ctrl+Shift+S navigates to studio.html
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'S' || e.key === 's')) {
        e.preventDefault();
        window.location.href = 'studio.html';
      }
    });

    // Initial render
    renderFrontProducts();
    renderFrontTheories();
  </script>
</body>
</html>
`;

// ============================================================================
// 2. DEDICATED BACK-OFFICE PAGE (studio.html)
// Pure Swiss design back-office page where everything is configurable at the fly
// ============================================================================
const studioHtmlContent = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DYAD Studio — Product Management & Knowledge Administration</title>
  <link rel="icon" href="./public/icon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

  <style>
    :root {
      --bg: #FFFFFF;
      --fg: #171717;
      --muted: #777777;
      --border: #EAEAEA;
      --surface: #F9F9F9;
      --mineral: #B6A18A;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      background: var(--bg);
      color: var(--fg);
      font-family: var(--font-sans);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    a { color: inherit; text-decoration: none; }
    button { cursor: pointer; font-family: inherit; border: none; background: none; }

    .container {
      max-width: 1240px;
      margin: 0 auto;
      padding: 0 32px;
    }

    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 11px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    /* Studio Topbar */
    header.studio-topbar {
      height: 64px;
      border-bottom: 1px solid var(--border);
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      position: sticky;
      top: 0;
      z-index: 50;
      display: flex;
      align-items: center;
    }

    .topbar-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-mark {
      width: 20px;
      height: 20px;
      position: relative;
    }
    .brand-mark::before, .brand-mark::after {
      content: '';
      position: absolute;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--fg);
      top: 6px;
    }
    .brand-mark::before { left: 2px; }
    .brand-mark::after { right: 2px; opacity: 0.5; }

    .brand-title {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.14em;
    }

    .status-pill {
      font-size: 10px;
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #A7F3D0;
      padding: 3px 8px;
      border-radius: 9999px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 9px 18px;
      font-size: 12px;
      font-weight: 500;
      border-radius: 8px;
      transition: all 0.2s ease;
    }
    .btn-primary {
      background: var(--fg);
      color: #FFFFFF;
      border: 1px solid var(--fg);
    }
    .btn-primary:hover {
      background: #000000;
    }
    .btn-secondary {
      background: #FFFFFF;
      color: var(--fg);
      border: 1px solid var(--border);
    }
    .btn-secondary:hover {
      background: var(--surface);
      border-color: #B5B5B5;
    }

    /* Tabs */
    .tab-bar {
      display: flex;
      gap: 8px;
      margin: 32px 0 24px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 12px;
    }
    .tab-btn {
      padding: 8px 16px;
      font-size: 13px;
      font-weight: 500;
      border-radius: 8px;
      color: var(--muted);
      transition: all 0.2s ease;
    }
    .tab-btn.active, .tab-btn:hover {
      background: var(--surface);
      color: var(--fg);
    }

    /* KPI Summary Row */
    .kpi-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 36px;
    }
    .kpi-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 20px;
    }
    .kpi-card .num {
      font-size: 32px;
      font-weight: 600;
      letter-spacing: -0.03em;
      margin-bottom: 2px;
    }
    .kpi-card .label {
      font-size: 11px;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    /* Cards */
    .edit-card {
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 28px;
      margin-bottom: 24px;
      transition: border-color 0.2s ease;
    }
    .edit-card:hover {
      border-color: #B5B5B5;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 16px;
    }
    .grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .form-group label {
      font-size: 11px;
      font-weight: 600;
      color: #333333;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .form-group input, .form-group textarea, .form-group select {
      padding: 10px 14px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 13px;
      font-family: inherit;
      color: #171717;
      background: #FFFFFF;
      outline: none;
      transition: border-color 0.2s ease;
    }
    .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
      border-color: #171717;
      box-shadow: 0 0 0 2px rgba(23, 23, 23, 0.05);
    }

    .saved-badge {
      display: none;
      color: #10B981;
      font-size: 12px;
      font-weight: 600;
      align-items: center;
      gap: 4px;
    }

    /* Fast Product Creator with Live iPhone */
    .create-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 40px;
    }

    .iphone-case {
      width: 290px;
      height: 590px;
      background: #0D0D0E;
      border-radius: 48px;
      padding: 10px;
      box-shadow: 0 0 0 2px #262628, 0 24px 60px -12px rgba(0, 0, 0, 0.25);
      position: relative;
      overflow: hidden;
      margin: 0 auto;
    }
    .dynamic-island {
      position: absolute;
      top: 18px;
      left: 50%;
      transform: translateX(-50%);
      width: 86px;
      height: 22px;
      background: #000000;
      border-radius: 16px;
      z-index: 20;
    }
    .iphone-screen {
      width: 100%;
      height: 100%;
      background: #FFFFFF;
      border-radius: 40px;
      overflow: hidden;
      padding: 50px 16px 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .home-indicator {
      position: absolute;
      bottom: 14px;
      left: 50%;
      transform: translateX(-50%);
      width: 90px;
      height: 3px;
      background: #171717;
      border-radius: 2px;
      z-index: 20;
    }

    @media (max-width: 900px) {
      .kpi-row { grid-template-columns: 1fr 1fr; }
      .grid-2, .grid-3 { grid-template-columns: 1fr; }
      .create-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

  <!-- Topbar -->
  <header class="studio-topbar">
    <div class="container topbar-inner">
      <div class="brand-group">
        <span class="brand-mark"></span>
        <span class="brand-title">DYAD STUDIO OS</span>
        <span class="status-pill">● Mode Administration</span>
      </div>

      <div style="display: flex; align-items: center; gap: 12px;">
        <button onclick="resetDefaults()" class="btn btn-secondary">
          Réinitialiser défauts
        </button>
        <a href="index.html" class="btn btn-primary">
          <span>← Retour au site public</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container" style="padding-top: 32px; padding-bottom: 80px;">
    
    <div>
      <h1 style="font-size: 28px; font-weight: 500; letter-spacing: -0.02em; margin-bottom: 6px;">
        Console d'Administration du Portefeuille
      </h1>
      <p style="font-size: 14px; color: var(--muted);">
        Paramétrez à la volée les SaaS, les sites de théorie et les descriptions sans barrière d'authentification.
      </p>
    </div>

    <!-- KPIs -->
    <div class="tab-bar">
      <button class="tab-btn active" id="tabSaasBtn" onclick="showTab('saas')">
        📦 Portefeuille SaaS (Noms & Descriptions)
      </button>
      <button class="tab-btn" id="tabTheoriesBtn" onclick="showTab('theories')">
        🔬 Disciplines & Théories Scientifiques
      </button>
      <button class="tab-btn" id="tabNewBtn" onclick="showTab('new')">
        + Créer un Nouveau Produit (&lt; 2 min)
      </button>
    </div>

    <div class="kpi-row">
      <div class="kpi-card">
        <div class="num" id="kpiTotal">4</div>
        <div class="label">Produits au portefeuille</div>
      </div>
      <div class="kpi-card">
        <div class="num" style="color: #10B981;" id="kpiPublished">4</div>
        <div class="label">Produits publiés en ligne</div>
      </div>
      <div class="kpi-card">
        <div class="num" style="color: #F59E0B;" id="kpiDrafts">0</div>
        <div class="label">Brouillons en préparation</div>
      </div>
      <div class="kpi-card">
        <div class="num" style="color: var(--mineral);" id="kpiTheories">8</div>
        <div class="label">Corpus théoriques actifs</div>
      </div>
    </div>

    <!-- ================= TAB 1: SAAS PRODUCTS ================= -->
    <div id="tabSaas">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
        <h2 style="font-size: 18px; font-weight: 500;">SaaS et Produits en Exploitation</h2>
        <button onclick="showTab('new')" class="btn btn-primary" style="font-size: 11px;">
          + Ajouter un Produit
        </button>
      </div>

      <div id="saasContainer">
        <!-- Rendered by JS -->
      </div>
    </div>

    <!-- ================= TAB 2: THEORIES ================= -->
    <div id="tabTheories" style="display: none;">
      <div style="margin-bottom: 24px;">
        <h2 style="font-size: 18px; font-weight: 500;">Corpus Théoriques & Disciplines</h2>
        <p style="font-size: 13px; color: var(--muted);">
          Modifiez les noms, descriptions et auteurs associés pour chaque domaine scientifique.
        </p>
      </div>

      <div id="theoriesContainer">
        <!-- Rendered by JS -->
      </div>
    </div>

    <!-- ================= TAB 3: CREATE PRODUCT (< 2 MIN) ================= -->
    <div id="tabNew" style="display: none;">
      <div style="margin-bottom: 24px;">
        <h2 style="font-size: 18px; font-weight: 500;">Créer un Nouveau Produit Numérique (&lt; 2 minutes)</h2>
        <p style="font-size: 13px; color: var(--muted);">
          Renseignez les champs. L'aperçu iPhone se met à jour en temps réel.
        </p>
      </div>

      <div class="create-grid">
        <form id="newProductForm" onsubmit="handleCreateProduct(event)">
          <div class="grid-2">
            <div class="form-group">
              <label>Nom du Produit *</label>
              <input type="text" id="newName" required placeholder="Ex: Synchrony, Nexus, Rituals" oninput="updateMockupPreview()">
            </div>
            <div class="form-group">
              <label>URL du Site Disponible *</label>
              <input type="url" id="newUrl" required placeholder="https://synchrony.dyad.studio" oninput="updateMockupPreview()">
            </div>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label>Discipline & Thèse *</label>
              <input type="text" id="newCategory" required placeholder="Ex: Neurosciences Cognitives" oninput="updateMockupPreview()">
            </div>
            <div class="form-group">
              <label>Statut</label>
              <select id="newStatus">
                <option value="published">Publié (En ligne)</option>
                <option value="draft">Brouillon</option>
              </select>
            </div>
          </div>

          <div class="form-group" style="margin-bottom: 16px;">
            <label>Description & Mission (Job to be done) *</label>
            <textarea id="newJtbd" rows="3" required placeholder="Expliquez la mission et la promesse du produit..." oninput="updateMockupPreview()"></textarea>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label>3 Bénéfices Clients (1 par ligne)</label>
              <textarea id="newBenefits" rows="3" placeholder="Diagnostic relationnel immédiat&#10;Protocoles cliniques validés&#10;Régulation autonome"></textarea>
            </div>
            <div class="form-group">
              <label>3 Valeurs Business Studio (1 par ligne)</label>
              <textarea id="newValues" rows="3" placeholder="Abonnement récurrent SaaS&#10;Acquisition organique virale&#10;Dataset propriétaire"></textarea>
            </div>
          </div>

          <div style="display: flex; gap: 12px; margin-top: 20px;">
            <button type="submit" class="btn btn-primary" style="padding: 12px 24px;">
              Créer et intégrer au portefeuille ⚡
            </button>
            <button type="button" class="btn btn-secondary" onclick="showTab('saas')">
              Annuler
            </button>
          </div>
        </form>

        <!-- Live iPhone Preview -->
        <div>
          <div class="mono" style="font-size: 10px; color: var(--mineral); margin-bottom: 12px; text-align: center;">
            APERÇU IPHONE EN DIRECT (390x844)
          </div>
          <div class="iphone-case">
            <div class="dynamic-island"></div>
            <div class="iphone-screen">
              <div>
                <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 12px;">
                  <strong id="mockupBrand">NOUVEAU PRODUIT</strong>
                  <span style="color: #10B981; font-weight: 600;">● Prêt</span>
                </div>
                <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px; text-align: center; margin-bottom: 12px;">
                  <div class="mono" style="font-size: 8px; color: var(--mineral);" id="mockupCategory">DISCIPLINE</div>
                  <div style="font-size: 16px; font-weight: 600; margin: 4px 0;" id="mockupTitle">Titre du Produit</div>
                  <div style="font-size: 9px; color: var(--muted);" id="mockupUrl">https://...</div>
                </div>
                <div style="background: #FFFFFF; border: 1px solid var(--border); border-radius: 12px; padding: 12px; font-size: 11px; color: #444444; line-height: 1.4;" id="mockupJtbd">
                  La description du produit apparaîtra ici au fil de la frappe.
                </div>
              </div>
              <button class="btn btn-primary" style="width: 100%; font-size: 10px; padding: 8px;">
                Visiter le site ↗
              </button>
            </div>
            <div class="home-indicator"></div>
          </div>
        </div>
      </div>
    </div>

  </main>

  <script>
    const DEFAULT_PRODUCTS = [
      {
        id: "prod-001",
        name: "Couple Moderne",
        slug: "couple-moderne",
        url: "https://couple-moderne.fr",
        category: "Psychologie du couple & Thérapie Systémique",
        status: "published",
        version: "v2.4 Live",
        jtbd: "Plateforme d'analyse systémique et de modélisation des dynamiques conjugales contemporaines. Comprendre les dynamiques inconscientes, les attentes asymétriques et la charge émotionnelle au sein du couple contemporain grâce à des modélisations sociologiques et comportementales.",
        customer_benefits: [
          "Diagnostic relationnel objectif basé sur plus de 40 ans de recherches en psychologie conjugale (John Gottman) et thérapie systémique.",
          "Décodeur de reproches et simulateurs d'attentes pour désamorcer les conflits récurrents avant leur cristallisation.",
          "Générateur d'accords bilatéraux pour aligner concrètement vision du couple, finances, parentalité et intimité."
        ],
        business_values: [
          "Génération de revenus récurrents via abonnement premium B2C (outils d'évaluation approfondis et rituels).",
          "Acquisition organique à fort coefficient de viralité portée par les outils de simulation interactive.",
          "Constitution d'un dataset comportemental anonymisé propriétaire sur les évolutions du couple contemporain."
        ]
      },
      {
        id: "prod-002",
        name: "Relatio",
        slug: "relatio",
        url: "https://relatio.dyad.studio",
        category: "Théorie de l'attachement & Cognition",
        status: "published",
        version: "v1.8 Live",
        jtbd: "Cartographie cognitive et analyse prédictive des schémas d'attachement et d'affinités interpersonnelles. Analyser ses schémas relationnels et styles d'attachement pour identifier ses déclencheurs émotionnels et transformer durablement sa façon d'interagir.",
        customer_benefits: [
          "Cartographie visuelle précise de vos schémas relationnels et de vos mécanismes d'évitement ou d'anxiété.",
          "Protocoles de régulation affective et communication non-violente validés par la recherche clinique.",
          "Recommandations individualisées issues des neurosciences cognitives et affectives."
        ],
        business_values: [
          "Modèle freemium à forte conversion vers un parcours d'intelligence relationnelle assisté par IA scientifique.",
          "Rétention utilisateur élevée (> 65% à 90 jours) structurée autour de bilans hebdomadaires.",
          "Différenciation radicale face aux applications de coaching par un ancrage académique et l'absence de pseudo-science."
        ]
      },
      {
        id: "prod-003",
        name: "DeepTalk",
        slug: "deeptalk",
        url: "https://deeptalk.dyad.studio",
        category: "Psychologie sociale & Vulnérabilité",
        status: "published",
        version: "v3.1 Live",
        jtbd: "Technologie conversationnelle calibrée sur les protocoles de vulnérabilité progressive et de connexion émotionnelle. Dépasser les conversations superficielles et restaurer une intimité authentique par des séquences de questionnement calibrées scientifiquement.",
        customer_benefits: [
          "Séquences de questions calibrées sur les protocoles empiriques de vulnérabilité progressive (modèle Arthur Aron).",
          "Adaptation contextuelle selon la phase relationnelle : nouvelles rencontres, couples établis ou cercles d'intimité.",
          "Espace d'échange confidentiel et structuré favorisant la désinhibition saine et l'écoute active."
        ],
        business_values: [
          "Expansion organique bilatérale par l'usage simultané physique de deux interlocuteurs.",
          "Faible coût marginal d'infrastructure et rentabilité opérationnelle immédiate supérieure à 90%.",
          "Point d'entrée à faible friction dans l'écosystème de produits du studio DYAD."
        ]
      },
      {
        id: "prod-004",
        name: "Wingmate",
        slug: "wingmate",
        url: "https://wingmate.dyad.studio",
        category: "Anthropologie & Aisance sociale",
        status: "published",
        version: "v2.0 Live",
        jtbd: "Système d'apprentissage comportemental dédié au décodage des signaux sociaux et à l'aisance relationnelle éthique. Décoder les signaux non-verbaux, le consentement explicite et le timing social pour bâtir une confiance relationnelle sans artifice.",
        customer_benefits: [
          "Compréhension fine des signaux sociaux fondée sur l'anthropologie de la séduction et l'éthologie humaine.",
          "Abandon des scripts manipulateurs au profit d'une présence authentique, respectueuse et empathique.",
          "Exercices d'exposition graduée pour neutraliser l'anxiété sociale et les biais d'interprétation négatifs."
        ],
        business_values: [
          "Positionnement préemptif sur un segment déserté par les acteurs sérieux, captant une audience haut de gamme.",
          "Forte recommandation entre pairs et légitimité académique ouvrant des opportunités de partenariats.",
          "Valeur vie client (LTV) optimisée par une progression par paliers de compétences validés."
        ]
      }
    ];

    const DEFAULT_THEORIES = [
      {
        id: "th-01",
        name: "Psychologie Clinique & Systémique",
        description: "Théorie de l'attachement de John Bowlby, schémas cognitifs interpersonnels et thérapies systémiques de couple.",
        author: "John Bowlby · Sue Johnson"
      },
      {
        id: "th-02",
        name: "Neurosciences Affectives",
        description: "Biologie de l'attachement, rôle de l'ocytocine, de la dopamine et régulation neurologique du système de récompense.",
        author: "Helen Fisher · Jaak Panksepp"
      },
      {
        id: "th-03",
        name: "Sociologie Contemporaine",
        description: "Impact des technologies de rencontre, marchandisation du sentiment et désillusion des choix sentimentaux modernes.",
        author: "Eva Illouz · Anthony Giddens"
      },
      {
        id: "th-04",
        name: "Anthropologie du Lien",
        description: "Évolution des rituels de séduction, morphologie des contrats conjugaux à travers les civilisations et parenté.",
        author: "Claude Lévi-Strauss"
      },
      {
        id: "th-05",
        name: "Psychologie Sociale & Intimité",
        description: "Vulnérabilité progressive réciproque, génération expérimentale d'intimité interpersonnelle et empathie.",
        author: "Arthur Aron · Caryl Rusbult"
      },
      {
        id: "th-06",
        name: "Éthologie & Signaux Sociaux",
        description: "Décodage de la communication non-verbale, du timing relationnel et de la synchronie posturale.",
        author: "Paul Ekman · Edward Hall"
      },
      {
        id: "th-07",
        name: "Thérapie Systémique Conjugale",
        description: "Modélisation mathématique et prédictive de la stabilité conjugale (ratio 5:1 de Gottman, 4 cavaliers).",
        author: "John & Julie Gottman"
      },
      {
        id: "th-08",
        name: "Sciences Comportementales",
        description: "Nudges éthiques, ancrage d'habitudes d'écoute active et déconstruction des schémas d'évitement.",
        author: "Daniel Kahneman · BJ Fogg"
      }
    ];

    let dyadProducts = JSON.parse(localStorage.getItem('dyad_studio_products') || 'null') || DEFAULT_PRODUCTS;
    let dyadTheories = JSON.parse(localStorage.getItem('dyad_studio_theories') || 'null') || DEFAULT_THEORIES;

    function renderSaas() {
      const container = document.getElementById('saasContainer');
      if (!container) return;
      container.innerHTML = '';

      dyadProducts.forEach((prod, index) => {
        const bText = (prod.customer_benefits || []).join('\\n');
        const vText = (prod.business_values || []).join('\\n');

        container.innerHTML += \`
          <div class="edit-card" id="card-\${prod.id}">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <span class="mono" style="color: var(--mineral); font-weight: 700;">PRODUIT 0\${index+1}</span>
                <strong style="font-size: 17px;">\${prod.name}</strong>
              </div>
              <div style="display: flex; align-items: center; gap: 12px;">
                <span class="saved-badge" id="badge-\${prod.id}">✓ Enregistré</span>
                <button onclick="saveSaas('\${prod.id}')" class="btn btn-primary">
                  Enregistrer à la volée ⚡
                </button>
              </div>
            </div>

            <div class="grid-3">
              <div class="form-group">
                <label>Nom du Produit (Modifiable)</label>
                <input type="text" id="name-\${prod.id}" value="\${prod.name.replace(/"/g, '&quot;')}">
              </div>
              <div class="form-group">
                <label>URL du Site Disponible (Modifiable)</label>
                <input type="url" id="url-\${prod.id}" value="\${prod.url}">
              </div>
              <div class="form-group">
                <label>Discipline & Catégorie</label>
                <input type="text" id="cat-\${prod.id}" value="\${prod.category.replace(/"/g, '&quot;')}">
              </div>
            </div>

            <div class="form-group" style="margin-bottom: 16px;">
              <label>Description & Job to be done (Modifiable)</label>
              <textarea rows="3" id="jtbd-\${prod.id}">\${prod.jtbd}</textarea>
            </div>

            <div class="grid-2">
              <div class="form-group">
                <label>3 Bénéfices Clients (1 par ligne)</label>
                <textarea rows="3" id="benefits-\${prod.id}">\${bText}</textarea>
              </div>
              <div class="form-group">
                <label>3 Valeurs Business Studio (1 par ligne)</label>
                <textarea rows="3" id="values-\${prod.id}">\${vText}</textarea>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px; font-size: 12px; color: var(--muted);">
              <div>
                Statut :
                <select id="status-\${prod.id}" style="padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border);">
                  <option value="published" \${prod.status === 'published' ? 'selected' : ''}>Publié (En ligne)</option>
                  <option value="draft" \${prod.status === 'draft' ? 'selected' : ''}>Brouillon (Masqué)</option>
                </select>
              </div>
              <a href="\${prod.url}" target="_blank" style="text-decoration: underline;">
                Tester le lien : \${prod.url} ↗
              </a>
            </div>
          </div>
        \`;
      });

      updateKpis();
    }

    function renderTheories() {
      const container = document.getElementById('theoriesContainer');
      if (!container) return;
      container.innerHTML = '';

      dyadTheories.forEach((th, index) => {
        container.innerHTML += \`
          <div class="edit-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="mono" style="color: var(--mineral); font-weight: 700;">DISCIPLINE 0\${index+1}</span>
                <strong style="font-size: 16px;">\${th.name}</strong>
              </div>
              <div style="display: flex; align-items: center; gap: 10px;">
                <span class="saved-badge" id="th-badge-\${th.id}">✓ Enregistré</span>
                <button onclick="saveTheory('\${th.id}')" class="btn btn-primary" style="font-size: 11px;">
                  Enregistrer ⚡
                </button>
              </div>
            </div>

            <div class="grid-2">
              <div class="form-group">
                <label>Nom de la Discipline / Théorie</label>
                <input type="text" id="th-name-\${th.id}" value="\${th.name.replace(/"/g, '&quot;')}">
              </div>
              <div class="form-group">
                <label>Auteurs & Chercheurs associés</label>
                <input type="text" id="th-author-\${th.id}" value="\${th.author.replace(/"/g, '&quot;')}">
              </div>
            </div>

            <div class="form-group">
              <label>Description des Fondements Scientifiques</label>
              <textarea rows="2" id="th-desc-\${th.id}">\${th.description}</textarea>
            </div>
          </div>
        \`;
      });
    }

    function saveSaas(id) {
      const prod = dyadProducts.find(p => p.id === id);
      if (!prod) return;

      prod.name = document.getElementById('name-' + id).value.trim();
      prod.url = document.getElementById('url-' + id).value.trim();
      prod.category = document.getElementById('cat-' + id).value.trim();
      prod.jtbd = document.getElementById('jtbd-' + id).value.trim();
      prod.status = document.getElementById('status-' + id).value;

      const bRaw = document.getElementById('benefits-' + id).value;
      prod.customer_benefits = bRaw.split('\\n').map(s => s.trim()).filter(Boolean);

      const vRaw = document.getElementById('values-' + id).value;
      prod.business_values = vRaw.split('\\n').map(s => s.trim()).filter(Boolean);

      localStorage.setItem('dyad_studio_products', JSON.stringify(dyadProducts));

      const badge = document.getElementById('badge-' + id);
      if (badge) {
        badge.style.display = 'inline-flex';
        setTimeout(() => { badge.style.display = 'none'; }, 2000);
      }
      updateKpis();
    }

    function saveTheory(id) {
      const th = dyadTheories.find(t => t.id === id);
      if (!th) return;

      th.name = document.getElementById('th-name-' + id).value.trim();
      th.author = document.getElementById('th-author-' + id).value.trim();
      th.description = document.getElementById('th-desc-' + id).value.trim();

      localStorage.setItem('dyad_studio_theories', JSON.stringify(dyadTheories));

      const badge = document.getElementById('th-badge-' + id);
      if (badge) {
        badge.style.display = 'inline-flex';
        setTimeout(() => { badge.style.display = 'none'; }, 2000);
      }
    }

    function handleCreateProduct(e) {
      e.preventDefault();
      const name = document.getElementById('newName').value.trim();
      const url = document.getElementById('newUrl').value.trim();
      const category = document.getElementById('newCategory').value.trim();
      const status = document.getElementById('newStatus').value;
      const jtbd = document.getElementById('newJtbd').value.trim();
      const benefits = document.getElementById('newBenefits').value.split('\\n').map(s => s.trim()).filter(Boolean);
      const values = document.getElementById('newValues').value.split('\\n').map(s => s.trim()).filter(Boolean);

      const newProduct = {
        id: 'prod-' + Date.now(),
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        url,
        category,
        status,
        version: 'v1.0 Live',
        jtbd,
        customer_benefits: benefits.length ? benefits : ['Diagnostic immédiat', 'Accompagnement scientifique', 'Régulation autonome'],
        business_values: values.length ? values : ['Revenus récurrents SaaS', 'Acquisition organique', 'Dataset propriétaire']
      };

      dyadProducts.push(newProduct);
      localStorage.setItem('dyad_studio_products', JSON.stringify(dyadProducts));

      document.getElementById('newProductForm').reset();
      renderSaas();
      showTab('saas');
      alert('Produit "' + name + '" ajouté avec succès au portefeuille DYAD !');
    }

    function updateMockupPreview() {
      const name = document.getElementById('newName').value || 'NOUVEAU PRODUIT';
      const category = document.getElementById('newCategory').value || 'DISCIPLINE';
      const url = document.getElementById('newUrl').value || 'https://...';
      const jtbd = document.getElementById('newJtbd').value || 'La description du produit apparaîtra ici au fil de la frappe.';

      document.getElementById('mockupBrand').textContent = name.toUpperCase();
      document.getElementById('mockupTitle').textContent = name;
      document.getElementById('mockupCategory').textContent = category.toUpperCase();
      document.getElementById('mockupUrl').textContent = url;
      document.getElementById('mockupJtbd').textContent = jtbd;
    }

    function updateKpis() {
      const total = dyadProducts.length;
      const pub = dyadProducts.filter(p => p.status === 'published').length;
      const drafts = dyadProducts.filter(p => p.status === 'draft').length;

      document.getElementById('kpiTotal').textContent = total;
      document.getElementById('kpiPublished').textContent = pub;
      document.getElementById('kpiDrafts').textContent = drafts;
      document.getElementById('kpiTheories').textContent = dyadTheories.length;
    }

    function showTab(tabName) {
      document.getElementById('tabSaasBtn').classList.toggle('active', tabName === 'saas');
      document.getElementById('tabTheoriesBtn').classList.toggle('active', tabName === 'theories');
      document.getElementById('tabNewBtn').classList.toggle('active', tabName === 'new');

      document.getElementById('tabSaas').style.display = tabName === 'saas' ? 'block' : 'none';
      document.getElementById('tabTheories').style.display = tabName === 'theories' ? 'block' : 'none';
      document.getElementById('tabNew').style.display = tabName === 'new' ? 'block' : 'none';
    }

    function resetDefaults() {
      if (confirm('Voulez-vous réinitialiser tous les produits et théories aux données par défaut du studio ?')) {
        localStorage.removeItem('dyad_studio_products');
        localStorage.removeItem('dyad_studio_theories');
        dyadProducts = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
        dyadTheories = JSON.parse(JSON.stringify(DEFAULT_THEORIES));
        renderSaas();
        renderTheories();
        alert('Données réinitialisées.');
      }
    }

    renderSaas();
    renderTheories();
  </script>
</body>
</html>
`;

// Write files
fs.writeFileSync(path.join(projectRoot, 'index.html'), indexHtmlContent, 'utf8');
fs.writeFileSync(path.join(projectRoot, 'public/index.html'), indexHtmlContent, 'utf8');
fs.writeFileSync(path.join(projectRoot, 'studio.html'), studioHtmlContent, 'utf8');
fs.writeFileSync(path.join(projectRoot, 'public/studio.html'), studioHtmlContent, 'utf8');

console.log('Successfully built index.html and studio.html cleanly in root and public!');
