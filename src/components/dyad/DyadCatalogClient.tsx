'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  LayoutGrid,
  List,
  RefreshCw,
  Repeat,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { DyadCatalogPayload, DyadSaas } from '@/types/dyad';
import { DYAD_CATEGORIES, getCategoryMeta } from '@/lib/dyad-categories';
import { DyadAmbientBg } from './DyadAmbientBg';
import { DyadMark } from './DyadMark';
import { ThemeToggle } from './ThemeToggle';
import { DyadSaasCard } from './DyadSaasCard';
import { DyadDetailDrawer } from './DyadDetailDrawer';
import { VerticalPreviewFrame } from './VerticalPreviewFrame';

type ViewMode = 'grid' | 'grouped';

interface DyadCatalogClientProps {
  initialData: DyadCatalogPayload;
}

const VALUE_PILLARS = [
  {
    index: '01',
    icon: Compass,
    title: 'Décodez les signaux réels',
    body: 'Fini les conseils vagues ou les interprétations à l’instinct. Chaque outil transforme une situation floue en grille lisible.',
  },
  {
    index: '02',
    icon: Repeat,
    title: 'Cassez vos boucles répétitives',
    body: 'Attachement anxieux, retrait, escalade ou dépendance : repérez le mécanisme exact en quelques minutes avant qu’il ne recommence.',
  },
  {
    index: '03',
    icon: Sparkles,
    title: 'Décidez avec lucidité',
    body: 'Poursuivre, ajuster ou tourner la page : passez de l’émotion brute à une décision claire, testable et actionnable en 30 secondes.',
  },
] as const;

export const DyadCatalogClient: React.FC<DyadCatalogClientProps> = ({
  initialData,
}) => {
  const [catalog, setCatalog] = useState<DyadCatalogPayload>(initialData);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');
  const [activeOnly, setActiveOnly] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedItem, setSelectedItem] = useState<DyadSaas | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        searchInputRef.current?.focus();
      } else if (e.key === '/' && !typing && !selectedItem) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await fetch('/api/dyad?refresh=1', { method: 'GET' });
      if (res.ok) {
        const next: DyadCatalogPayload = await res.json();
        setCatalog(next);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const orderedCategories = useMemo(() => {
    const known = new Set<string>(DYAD_CATEGORIES.map((c) => c.name));
    const extras = Object.keys(catalog.categoryCounts).filter(
      (n) => n && !known.has(n) && (catalog.categoryCounts[n] || 0) > 0
    );
    return [
      ...DYAD_CATEGORIES.map((meta) => ({
        ...meta,
        count: catalog.categoryCounts[meta.name] || 0,
      })),
      ...extras.map((name) => ({
        ...getCategoryMeta(name),
        name,
        count: catalog.categoryCounts[name] || 0,
      })),
    ];
  }, [catalog.categoryCounts]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('fr');
    return catalog.items.filter((item) => {
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
      if (activeOnly && !item.isActive) return false;
      if (!q) return true;
      const haystack = [
        item.code,
        item.id,
        item.rawName,
        item.name,
        item.category,
        item.description,
        item.problem,
        item.jobToBeDone,
        item.businessValue1,
        item.businessValue2,
        item.businessValue3,
      ]
        .join(' ')
        .toLocaleLowerCase('fr');
      return haystack.includes(q);
    });
  }, [catalog.items, selectedCategory, activeOnly, query]);

  const groupedSections = useMemo(() => {
    const byCat = new Map<string, DyadSaas[]>();
    for (const item of filteredItems) {
      const list = byCat.get(item.category) || [];
      list.push(item);
      byCat.set(item.category, list);
    }
    return orderedCategories
      .map((meta) => ({ meta, items: byCat.get(meta.name) || [] }))
      .filter((section) => section.items.length > 0);
  }, [filteredItems, orderedCategories]);

  // 3 curated hero preview cards showcasing portrait viewports immediately above the fold
  const featuredHeroItems = useMemo(() => {
    const actives = catalog.items.filter((i) => i.isActive);
    return actives.slice(0, 3);
  }, [catalog.items]);

  const selectedIndex = useMemo(
    () => (selectedItem ? filteredItems.findIndex((i) => i.id === selectedItem.id) : -1),
    [filteredItems, selectedItem]
  );

  const resetFilters = () => {
    setSelectedCategory('ALL');
    setQuery('');
    setActiveOnly(false);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <DyadAmbientBg />

      {/* Minimal Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="group flex items-center gap-3">
            <DyadMark size={30} animated />
            <div className="flex items-baseline gap-2">
              <span className="text-[15px] font-bold tracking-[0.2em] text-[var(--ink)]">
                DYAD
              </span>
              <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Relational Studio
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[var(--ink-secondary)]">
            <a href="#pourquoi" className="hover:text-[var(--ink)] transition-colors">
              Pourquoi Dyad
            </a>
            <a href="#catalogue" className="hover:text-[var(--ink)] transition-colors">
              Les {catalog.totalCount} outils
            </a>
            <a href="#categories" className="hover:text-[var(--ink)] transition-colors">
              {catalog.categoryCount} moments clés
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              title={`Synchroniser depuis l'onglet Dyad (source : ${catalog.source})`}
              className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-[10px] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] cursor-pointer"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  catalog.source === 'snapshot' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
              />
              <span>Live</span>
              <RefreshCw className={`h-3 w-3 ${refreshing ? 'animate-spin' : ''}`} />
            </button>

            <ThemeToggle />

            {/* Subtle utility link — discreet, never a loud CTA */}
            <Link
              href="/studio"
              className="hidden lg:inline-flex h-8 items-center rounded-full px-2.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
              title="Accès discreet Studio Back-Office"
            >
              Studio
            </Link>
          </div>
        </div>
      </header>

      {/* B2C CONVERSION HERO */}
      <section id="top" className="relative">
        <div className="mx-auto max-w-[1380px] px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Copy column */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[11.5px] font-medium text-[var(--ink-secondary)] shadow-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warm)]" />
                <span>
                  {catalog.totalCount} micro-outils conçus pour vos vraies relations
                </span>
              </div>

              <h1 className="font-display text-[48px] leading-[0.99] tracking-[-0.025em] text-[var(--ink)] sm:text-[64px] lg:text-[74px]">
                Arrêtez de deviner.{' '}
                <em className="italic text-[var(--accent-warm)]">
                  Comprenez enfin
                </em>{' '}
                ce qui se joue entre vous.
              </h1>

              <p className="max-w-xl text-[16px] leading-relaxed text-[var(--ink-secondary)] sm:text-[17.5px]">
                Premier rendez-vous flou, cycle anxieux-évitant, doute sur un couple ou
                rupture difficile : Dyad réunit{' '}
                <strong className="font-semibold text-[var(--ink)]">
                  {catalog.totalCount} applications ciblées
                </strong>{' '}
                issues de la psychologie relationnelle pour obtenir une réponse lucide en
                moins de 30 secondes.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#catalogue"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3.5 text-[13.5px] font-medium text-[var(--accent-primary-ink)] shadow-sm transition-all hover:opacity-90 active:scale-[0.99]"
                >
                  <span>Explorer les {catalog.totalCount} outils</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    searchInputRef.current?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'center',
                    });
                    window.setTimeout(() => searchInputRef.current?.focus(), 350);
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <Search className="h-4 w-4 text-[var(--ink-muted)]" />
                  <span>Chercher ma situation</span>
                  <kbd className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                    ⌘K
                  </kbd>
                </button>
              </div>

              {/* Micro-proof row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-6 text-[12px] text-[var(--ink-muted)]">
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[13px] font-semibold tabular-nums text-[var(--ink)]">
                    {catalog.activeCount}
                  </span>
                  outils actifs vérifiés
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[13px] font-semibold tabular-nums text-[var(--ink)]">
                    {catalog.categoryCount}
                  </span>
                  moments de vie couverts
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[13px] font-semibold text-[var(--ink)]">
                    30s
                  </span>
                  pour trouver l’outil exact
                </span>
              </div>
            </div>

            {/* Right: 3-card vertical screenshot showcase fan */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="relative mx-auto flex h-[430px] max-w-[460px] items-center justify-center">
                {featuredHeroItems.map((item, idx) => {
                  const positions = [
                    '-translate-x-24 translate-y-6 -rotate-6 scale-[0.86] z-10 opacity-90',
                    'translate-x-24 translate-y-8 rotate-6 scale-[0.86] z-10 opacity-90',
                    'translate-x-0 -translate-y-2 rotate-0 scale-100 z-20',
                  ];
                  const orderIdx = idx === 0 ? 2 : idx === 1 ? 0 : 1;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className={`group absolute w-[225px] text-left transition-all duration-300 hover:z-30 hover:scale-[1.04] hover:rotate-0 cursor-pointer ${positions[orderIdx]}`}
                      aria-label={`Découvrir ${item.name}`}
                    >
                      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2 shadow-2xl">
                        <VerticalPreviewFrame item={item} aspect="3/4" priority={orderIdx === 2} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY DYAD — 3-PILLAR VALUE PROOF BAND */}
      <section
        id="pourquoi"
        className="border-y border-[var(--border)] bg-[var(--surface)]/55 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.index} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--accent-warm)] shadow-xs">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--ink-muted)]">
                      {pillar.index}
                    </span>
                  </div>
                  <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                    {pillar.title}
                  </h2>
                  <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7 RELATIONAL MOMENTS OVERVIEW */}
      <section id="categories" className="mx-auto w-full max-w-[1380px] px-4 pt-16 pb-6 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Votre moment relationnel
            </span>
            <h2 className="font-display text-4xl leading-[1.06] tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
              Choisissez ce que vous traversez maintenant.
            </h2>
          </div>
          <p className="font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
            {catalog.categoryCount} catégories · {catalog.totalCount} outils
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {orderedCategories.map((cat) => {
            const pct = catalog.totalCount > 0 ? (cat.count / catalog.totalCount) * 100 : 0;
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => {
                  setSelectedCategory((prev) => (prev === cat.name ? 'ALL' : cat.name));
                  document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={
                  active
                    ? { borderColor: cat.accentBorder, backgroundColor: cat.accentSoft }
                    : undefined
                }
                className="dyad-card group flex flex-col justify-between rounded-2xl p-4 text-left cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: cat.accent }}
                    />
                    <span className="font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
                      {cat.count}
                    </span>
                  </div>
                  <h3 className="text-[13.5px] font-semibold leading-snug text-[var(--ink)]">
                    {cat.name}
                  </h3>
                  <p className="text-[12px] leading-relaxed text-[var(--ink-secondary)]">
                    {cat.b2cHook}
                  </p>
                </div>
                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(pct, 4)}%`, backgroundColor: cat.accent }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* STICKY CATALOG TOOLBAR */}
      <div
        id="catalogue"
        className="sticky top-16 z-20 mt-8 border-y border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-xl"
      >
        <div className="mx-auto max-w-[1380px] px-4 py-3 sm:px-6 lg:px-8 space-y-2.5">
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-xl">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Décrivez un blocage, un nom, une question (ex. évitant, rupture, désir)..."
                className="h-10 w-full rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] pl-10 pr-16 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                aria-label="Rechercher dans le catalogue Dyad"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                  aria-label="Effacer la recherche"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 rounded border border-[var(--border)] bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                  /
                </kbd>
              )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveOnly((p) => !p)}
                aria-pressed={activeOnly}
                className={`inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-[12px] font-medium transition-colors cursor-pointer ${
                  activeOnly
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-[var(--ink)]'
                    : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    activeOnly ? 'bg-emerald-500' : 'bg-[var(--ink-muted)]/40'
                  }`}
                />
                <span>Actifs</span>
                <span className="font-mono text-[10px] tabular-nums text-[var(--ink-muted)]">
                  {catalog.activeCount}
                </span>
              </button>

              <div className="inline-flex h-10 items-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11.5px] font-medium transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Portraits</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grouped')}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11.5px] font-medium transition-colors cursor-pointer ${
                    viewMode === 'grouped'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Par thème</span>
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Category Pills */}
          <nav
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto lg:flex-wrap"
            aria-label="Filtrer par catégorie"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'border-transparent bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]'
                  : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span>Tout</span>
              <span className="font-mono text-[10px] tabular-nums opacity-75">
                {catalog.totalCount}
              </span>
            </button>

            {orderedCategories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === cat.name ? 'ALL' : cat.name))
                  }
                  style={
                    active
                      ? {
                          borderColor: cat.accentBorder,
                          backgroundColor: cat.accentSoft,
                          color: 'var(--ink)',
                        }
                      : undefined
                  }
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? ''
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: cat.accent }}
                  />
                  <span className="whitespace-nowrap">{cat.shortLabel}</span>
                  <span className="font-mono text-[10px] tabular-nums text-[var(--ink-muted)]">
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* MAIN CATALOG GRID */}
      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-10 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="mx-auto my-14 max-w-md rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-14 text-center space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              0 résultat
            </p>
            <h3 className="font-display text-3xl text-[var(--ink)]">
              Aucun outil trouvé pour cette recherche.
            </h3>
            <p className="text-[13.5px] text-[var(--ink-secondary)]">
              Essayez un mot plus large ou affichez les {catalog.totalCount} outils du
              catalogue.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-[12.5px] font-medium text-[var(--accent-primary-ink)] cursor-pointer"
            >
              Tout réafficher
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between text-[12px] text-[var(--ink-muted)]">
              <span className="font-mono tabular-nums">
                {filteredItems.length}{' '}
                {filteredItems.length > 1 ? 'outils affichés' : 'outil affiché'}
                {selectedCategory !== 'ALL' ? ` · ${selectedCategory}` : ''}
              </span>
              {(selectedCategory !== 'ALL' || activeOnly || query) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-mono text-[11px] text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--ink)] cursor-pointer"
                >
                  Réinitialiser
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredItems.map((item) => (
                <DyadSaasCard key={item.id} item={item} onSelect={setSelectedItem} />
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-14">
            {groupedSections.map(({ meta, items }) => {
              const totalInCat = catalog.categoryCounts[meta.name] || items.length;
              const pct =
                catalog.totalCount > 0 ? (totalInCat / catalog.totalCount) * 100 : 0;
              return (
                <section key={meta.name} className="space-y-6">
                  <div className="border-b border-[var(--border)] pb-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                      <div className="space-y-1 max-w-2xl">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: meta.accent }}
                          />
                          <span>Catégorie 0{Math.min(meta.order, 9)}</span>
                        </div>
                        <h2 className="font-display text-3xl text-[var(--ink)] sm:text-4xl">
                          {meta.name}
                        </h2>
                        <p className="text-[13.5px] text-[var(--ink-secondary)]">
                          {meta.b2cHook}
                        </p>
                      </div>
                      <span className="font-mono text-sm tabular-nums text-[var(--ink)]">
                        {items.length}{' '}
                        <span className="text-[var(--ink-muted)]">
                          ({pct.toFixed(1)}%)
                        </span>
                      </span>
                    </div>
                    <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(pct, 3)}%`,
                          backgroundColor: meta.accent,
                        }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((item) => (
                      <DyadSaasCard
                        key={item.id}
                        item={item}
                        onSelect={setSelectedItem}
                        compact
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      {/* CLOSING CONVERSION STRIP */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)]/70">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-3xl leading-[1.06] text-[var(--ink)] sm:text-4xl">
              Une seule question claire change souvent tout.
            </h2>
            <p className="text-[14px] text-[var(--ink-secondary)]">
              Ouvrez n’importe quel outil en un clic, sans jargon inutile. Tout est rangé
              par situation réelle.
            </p>
          </div>
          <a
            href="#catalogue"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3.5 text-[13px] font-medium text-[var(--accent-primary-ink)] transition-opacity hover:opacity-90"
          >
            <span>Parcourir le catalogue</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* FOOTER WITH DISCREET STUDIO BACK-OFFICE LINK */}
      <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-8">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-4 px-4 text-[12px] text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <DyadMark size={20} />
            <span className="font-semibold tracking-[0.14em] text-[var(--ink)]">
              DYAD
            </span>
            <span className="opacity-40">·</span>
            <span>Venture Studio en dynamiques sociales &amp; psychologie relationnelle</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[10.5px]">
            <span className="tabular-nums">
              {catalog.totalCount} SaaS · {catalog.categoryCount} catégories
            </span>
            <span className="opacity-40">·</span>
            <Link
              href="/studio"
              className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors underline-offset-4 hover:underline"
            >
              Studio Back-Office
            </Link>
          </div>
        </div>
      </footer>

      <DyadDetailDrawer
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        hasPrev={selectedIndex > 0}
        hasNext={selectedIndex >= 0 && selectedIndex < filteredItems.length - 1}
        onPrev={() => {
          if (selectedIndex > 0) setSelectedItem(filteredItems[selectedIndex - 1]);
        }}
        onNext={() => {
          if (selectedIndex >= 0 && selectedIndex < filteredItems.length - 1) {
            setSelectedItem(filteredItems[selectedIndex + 1]);
          }
        }}
        positionLabel={
          selectedIndex >= 0
            ? `${selectedIndex + 1} / ${filteredItems.length}`
            : undefined
        }
      />
    </div>
  );
};
