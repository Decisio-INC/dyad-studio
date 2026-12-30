'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  LayoutGrid,
  List,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { DyadCatalogPayload, DyadSaas } from '@/types/dyad';
import { DYAD_CATEGORIES, getCategoryMeta } from '@/lib/dyad-categories';
import { DyadMark } from './DyadMark';
import { DyadSaasCard } from './DyadSaasCard';
import { DyadDetailDrawer } from './DyadDetailDrawer';

type ViewMode = 'grid' | 'grouped';

interface DyadCatalogClientProps {
  initialData: DyadCatalogPayload;
}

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
  const [syncError, setSyncError] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Instant search keyboard shortcut: "/" or "⌘K" / "Ctrl+K"
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (e.key === '/' && !isTyping && !selectedItem) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  // Manual read-only refresh from `/api/dyad?refresh=1` (strictly `Dyad` tab)
  const handleRefresh = async () => {
    setRefreshing(true);
    setSyncError(null);
    try {
      const res = await fetch('/api/dyad?refresh=1', { method: 'GET' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const next: DyadCatalogPayload = await res.json();
      setCatalog(next);
    } catch {
      setSyncError('Synchronisation impossible — cache local conservé.');
    } finally {
      setRefreshing(false);
    }
  };

  // Ordered categories including any new unexpected category returned by the live sheet
  const orderedCategories = useMemo(() => {
    const knownNames = new Set<string>(DYAD_CATEGORIES.map((c) => c.name));
    const extras = Object.keys(catalog.categoryCounts).filter(
      (name) => name && !knownNames.has(name) && (catalog.categoryCounts[name] || 0) > 0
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

  // Filtered SaaS items
  const filteredItems = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('fr');

    return catalog.items.filter((item) => {
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) {
        return false;
      }
      if (activeOnly && !item.isActive) {
        return false;
      }
      if (!q) return true;

      const haystack = [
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

  // Grouped view sections
  const groupedSections = useMemo(() => {
    const byCat = new Map<string, DyadSaas[]>();
    for (const item of filteredItems) {
      const list = byCat.get(item.category) || [];
      list.push(item);
      byCat.set(item.category, list);
    }

    return orderedCategories
      .map((cat) => ({
        meta: cat,
        items: byCat.get(cat.name) || [],
      }))
      .filter((section) => section.items.length > 0);
  }, [filteredItems, orderedCategories]);

  // Drawer prev/next navigation over the currently filtered list
  const selectedIndex = useMemo(() => {
    if (!selectedItem) return -1;
    return filteredItems.findIndex((i) => i.id === selectedItem.id);
  }, [filteredItems, selectedItem]);

  const handleResetFilters = () => {
    setSelectedCategory('ALL');
    setQuery('');
    setActiveOnly(false);
  };

  const formattedSyncTime = useMemo(() => {
    const date = new Date(catalog.syncedAt);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }, [catalog.syncedAt]);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] flex flex-col">
      {/* Minimal Top Navigation */}
      <header className="border-b border-white/[0.08] bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <DyadMark size={24} />
            <span className="text-[14px] font-semibold tracking-[0.18em] text-[#FAFAFA]">
              DYAD
            </span>
            <span className="hidden sm:inline-block h-3.5 w-px bg-white/[0.1]" />
            <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Venture Studio
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111113] px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]"
              title={`Source lecture seule : onglet Dyad (gid=${catalog.gid})`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  catalog.source === 'live' ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              <span>
                {catalog.source === 'live' ? 'Live · Dyad' : 'Snapshot · Dyad'}
              </span>
              <span className="text-[#52525B] tabular-nums">{formattedSyncTime}</span>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#111113] px-2.5 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:text-[#FAFAFA] disabled:opacity-60 cursor-pointer"
              title="Recharger les données en lecture seule depuis l'onglet Dyad"
            >
              <RefreshCw
                className={`h-3 w-3 ${refreshing ? 'animate-spin' : ''}`}
              />
              <span className="hidden sm:inline">Sync</span>
            </button>

            <Link
              href="/studio"
              className="inline-flex h-8 items-center gap-1 rounded-md border border-white/[0.08] bg-transparent px-2.5 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:text-[#FAFAFA]"
            >
              <span>Studio</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </header>

      {/* Editorial Hero + Telemetry KPI Strip */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
                Social Dynamics · Relational Psychology · Behavioral Systems
              </p>
              <h1 className="text-3xl font-medium tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl lg:text-[42px] lg:leading-[1.08]">
                Index des systèmes relationnels Dyad.
              </h1>
              <p className="text-[14px] leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                Portefeuille vivant alimenté en lecture seule depuis l&apos;onglet{' '}
                <span className="font-mono text-[12px] text-[#FAFAFA]">Dyad</span>{' '}
                (Google Sheets). Chaque outil modélise un angle précis des interactions
                humaines, de l&apos;attraction à la reconstruction affective.
              </p>
            </div>

            {/* Live KPI Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:w-auto lg:min-w-[440px]">
              <div className="rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
                  Total SaaS
                </div>
                <div className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#FAFAFA]">
                  {catalog.totalCount}
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
                  Catégories
                </div>
                <div className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#FAFAFA]">
                  {catalog.categoryCount}
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
                  Actifs
                </div>
                <div className="mt-1 flex items-baseline gap-1.5 font-mono text-2xl font-medium tabular-nums text-[#FAFAFA]">
                  <span>{catalog.activeCount}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
                  Affichés
                </div>
                <div className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#FAFAFA]">
                  {filteredItems.length}
                </div>
              </div>
            </div>
          </div>

          {syncError && (
            <div className="mt-5 rounded-lg border border-amber-500/20 bg-amber-500/10 px-3.5 py-2 font-mono text-[11px] text-amber-200">
              {syncError}
            </div>
          )}

          {/* Subtle portfolio distribution bar */}
          <div className="mt-8 flex h-1.5 w-full overflow-hidden rounded-full bg-white/[0.04]">
            {orderedCategories.map((cat) => {
              const pct =
                catalog.totalCount > 0 ? (cat.count / catalog.totalCount) * 100 : 0;
              if (pct === 0) return null;
              const isDimmed =
                selectedCategory !== 'ALL' && selectedCategory !== cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) =>
                      prev === cat.name ? 'ALL' : cat.name
                    )
                  }
                  style={{
                    width: `${pct}%`,
                    backgroundColor: cat.accent,
                    opacity: isDimmed ? 0.2 : 0.85,
                  }}
                  className="h-full transition-opacity hover:opacity-100 cursor-pointer border-r border-[#09090B] last:border-r-0"
                  title={`${cat.name} — ${cat.count} SaaS (${pct.toFixed(1)}%)`}
                  aria-label={`Filtrer par ${cat.name}`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Sticky Filter Toolbar & Horizontal Category Bar */}
      <div className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#09090B]/92 backdrop-blur-md">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {/* Row 1: Search + Active toggle + View switcher */}
          <div className="flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
            {/* Instant Search */}
            <div className="relative flex-1 max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un SaaS, problème, Job to be Done, Business Value..."
                className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#111113] pl-9 pr-20 text-[13px] text-[#FAFAFA] placeholder:text-[#71717A] transition-colors focus:border-white/25 focus:outline-none"
                aria-label="Rechercher dans le catalogue Dyad"
              />
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="rounded p-0.5 text-[#71717A] hover:text-[#FAFAFA] cursor-pointer"
                    aria-label="Effacer la recherche"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-white/[0.1] bg-[#09090B] px-1.5 py-0.5 font-mono text-[10px] text-[#71717A]">
                    ⌘K
                  </kbd>
                )}
              </div>
            </div>

            {/* Right controls */}
            <div className="flex items-center justify-between md:justify-end gap-2.5">
              {/* Quick toggle: Actifs uniquement */}
              <button
                type="button"
                onClick={() => setActiveOnly((prev) => !prev)}
                aria-pressed={activeOnly}
                className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-[12px] font-medium transition-all cursor-pointer ${
                  activeOnly
                    ? 'border-emerald-400/40 bg-emerald-400/10 text-[#FAFAFA]'
                    : 'border-white/[0.08] bg-[#111113] text-[#A1A1AA] hover:border-[#27272A] hover:text-[#FAFAFA]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    activeOnly ? 'bg-emerald-400' : 'bg-[#52525B]'
                  }`}
                />
                <span>Actifs uniquement</span>
                <span className="font-mono text-[10px] tabular-nums text-[#71717A]">
                  {catalog.activeCount}
                </span>
              </button>

              {/* View Mode Switcher */}
              <div
                className="inline-flex h-9 items-center rounded-lg border border-white/[0.08] bg-[#111113] p-0.5"
                role="group"
                aria-label="Mode d'affichage"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex h-7.5 items-center gap-1.5 rounded-md px-2.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#27272A] text-[#FAFAFA]'
                      : 'text-[#71717A] hover:text-[#FAFAFA]'
                  }`}
                  aria-pressed={viewMode === 'grid'}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Matrix</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grouped')}
                  className={`inline-flex h-7.5 items-center gap-1.5 rounded-md px-2.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    viewMode === 'grouped'
                      ? 'bg-[#27272A] text-[#FAFAFA]'
                      : 'text-[#71717A] hover:text-[#FAFAFA]'
                  }`}
                  aria-pressed={viewMode === 'grouped'}
                >
                  <List className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Index groupé</span>
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: Horizontal Category Pill Bar */}
          <nav
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto lg:flex-wrap pb-3 pt-0.5"
            aria-label="Filtrer par catégorie"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-all cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'border-white/30 bg-[#FAFAFA] text-[#09090B]'
                  : 'border-white/[0.08] bg-[#111113] text-[#A1A1AA] hover:border-[#27272A] hover:text-[#FAFAFA]'
              }`}
            >
              <span>Tout</span>
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  selectedCategory === 'ALL' ? 'text-[#09090B]/70' : 'text-[#71717A]'
                }`}
              >
                {catalog.totalCount}
              </span>
            </button>

            {orderedCategories.map((cat) => {
              const isActive = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) =>
                      prev === cat.name ? 'ALL' : cat.name
                    )
                  }
                  style={
                    isActive
                      ? {
                          borderColor: cat.accentBorder,
                          backgroundColor: cat.accentSoft,
                          color: '#FAFAFA',
                        }
                      : undefined
                  }
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-all cursor-pointer ${
                    isActive
                      ? ''
                      : 'border-white/[0.08] bg-[#111113] text-[#A1A1AA] hover:border-[#27272A] hover:text-[#FAFAFA]'
                  }`}
                  title={cat.scope}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: cat.accent }}
                  />
                  <span className="whitespace-nowrap">{cat.shortLabel}</span>
                  <span className="font-mono text-[10px] tabular-nums text-[#71717A]">
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Catalog Content */}
      <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="mx-auto my-12 max-w-md rounded-2xl border border-dashed border-white/[0.12] bg-[#111113]/60 px-6 py-14 text-center space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
              0 résultat
            </p>
            <h2 className="text-lg font-medium text-[#FAFAFA]">
              Aucun SaaS ne correspond à ces filtres.
            </h2>
            <p className="text-[13px] text-[#A1A1AA]">
              Essayez un autre mot-clé ou réinitialisez la catégorie et le filtre
              « Actifs uniquement ».
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#FAFAFA] px-4 py-2 text-[12px] font-medium text-[#09090B] hover:bg-white cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* MATRIX GRID VIEW (1 / 2 / 3 columns) */
          <div className="space-y-4">
            <div className="flex items-center justify-between text-[12px] text-[#71717A]">
              <span className="font-mono tabular-nums">
                {filteredItems.length}{' '}
                {filteredItems.length > 1 ? 'systèmes affichés' : 'système affiché'}
                {selectedCategory !== 'ALL' ? ` · ${selectedCategory}` : ''}
              </span>
              {(selectedCategory !== 'ALL' || activeOnly || query) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="font-mono text-[11px] text-[#A1A1AA] hover:text-[#FAFAFA] underline underline-offset-4 cursor-pointer"
                >
                  Réinitialiser
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <DyadSaasCard
                  key={item.id}
                  item={item}
                  onSelect={setSelectedItem}
                />
              ))}
            </div>
          </div>
        ) : (
          /* GROUPED INDEX VIEW (7 structured macro sections) */
          <div className="space-y-12">
            {groupedSections.map(({ meta, items }) => {
              const totalInCategory = catalog.categoryCounts[meta.name] || items.length;
              const sharePct =
                catalog.totalCount > 0
                  ? (totalInCategory / catalog.totalCount) * 100
                  : 0;

              return (
                <section key={meta.name} className="space-y-5">
                  <div className="border-b border-white/[0.08] pb-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="space-y-1.5 max-w-2xl">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: meta.accent }}
                          />
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                            0{Math.min(meta.order, 9)} · Catégorie
                          </span>
                        </div>
                        <h2 className="text-xl font-medium tracking-[-0.02em] text-[#FAFAFA] sm:text-2xl">
                          {meta.name}
                        </h2>
                        <p className="text-[13px] text-[#A1A1AA]">{meta.scope}</p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right font-mono">
                          <div className="text-lg font-medium tabular-nums text-[#FAFAFA]">
                            {items.length}
                            {items.length !== totalInCategory && (
                              <span className="text-xs text-[#71717A]">
                                {' '}
                                / {totalInCategory}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] tabular-nums text-[#71717A]">
                            {sharePct.toFixed(1)}% du portefeuille
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Proportional Distribution Bar */}
                    <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/[0.05]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.max(sharePct, 2)}%`,
                          backgroundColor: meta.accent,
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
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

      {/* Minimal Footer */}
      <footer className="border-t border-white/[0.08] py-8 mt-12">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-4 text-[12px] text-[#71717A] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <DyadMark size={18} />
            <span className="font-mono text-[11px] text-[#A1A1AA]">
              DYAD Venture Studio
            </span>
            <span className="text-[#3F3F46]">·</span>
            <span>Lecture seule exclusive : onglet Dyad</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="tabular-nums">
              {catalog.totalCount} SaaS · {catalog.categoryCount} catégories
            </span>
            <Link
              href="/studio"
              className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
            >
              Studio ↗
            </Link>
          </div>
        </div>
      </footer>

      {/* Interactive SaaS Detail Drawer */}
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
