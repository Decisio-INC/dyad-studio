'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Edit3,
  ExternalLink,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Search,
  X,
} from 'lucide-react';
import {
  DyadCatalogPayload,
  DyadSaas,
  DyadStudioMutationInput,
  DyadStudioWriteResult,
} from '@/types/dyad';
import { DYAD_CATEGORIES, getCategoryMeta } from '@/lib/dyad-categories';
import { DyadAmbientBg } from '@/components/dyad/DyadAmbientBg';
import { DyadMark } from '@/components/dyad/DyadMark';
import { ThemeToggle } from '@/components/dyad/ThemeToggle';

interface DyadStudioClientProps {
  initialData: DyadCatalogPayload;
  userEmail: string;
}

const EMPTY_FORM: DyadStudioMutationInput = {
  name: '',
  glyph: '',
  thematique: 'Dynamiques sociales & Relations',
  category: DYAD_CATEGORIES[0].name,
  description: '',
  url: 'https://',
  problem: '',
  jobToBeDone: '',
  businessValue1: '',
  businessValue2: '',
  businessValue3: '',
  screenshotUrl: '',
  isActive: true,
};

export const DyadStudioClient: React.FC<DyadStudioClientProps> = ({
  initialData,
  userEmail,
}) => {
  const router = useRouter();
  const [catalog, setCatalog] = useState<DyadCatalogPayload>(initialData);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');
  const [syncing, setSyncing] = useState(false);
  const [driftMessage, setDriftMessage] = useState<string | null>(null);
  const [toast, setToast] = useState<{ kind: 'ok' | 'warn' | 'err'; text: string } | null>(null);

  // Editor Drawer state
  const [editingItem, setEditingItem] = useState<DyadSaas | 'NEW' | null>(null);
  const [form, setForm] = useState<DyadStudioMutationInput>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const showToast = (kind: 'ok' | 'warn' | 'err', text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => setToast((prev) => (prev?.text === text ? null : prev)), 4500);
  };

  const openCreate = () => {
    setFormError(null);
    setForm(EMPTY_FORM);
    setEditingItem('NEW');
  };

  const openEdit = (item: DyadSaas) => {
    setFormError(null);
    setForm({
      id: item.id,
      name: item.name,
      glyph: item.glyph || '',
      thematique: item.thematique,
      category: item.category,
      description: item.description,
      url: item.url,
      problem: item.problem,
      jobToBeDone: item.jobToBeDone,
      businessValue1: item.businessValue1,
      businessValue2: item.businessValue2,
      businessValue3: item.businessValue3,
      screenshotUrl: item.screenshotUrl || '',
      isActive: item.isActive,
    });
    setEditingItem(item);
  };

  const handleSyncFromSheet = async () => {
    setSyncing(true);
    setDriftMessage(null);
    try {
      const res = await fetch('/api/dyad/studio?refresh=1', { method: 'GET' });
      if (res.status === 401) {
        router.push('/studio/login');
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const next: DyadCatalogPayload = await res.json();
      if (next.contentHash !== catalog.contentHash) {
        setDriftMessage(
          `Modifications externes détectées dans l’onglet Dyad (${catalog.totalCount} → ${next.totalCount} entrées). Vue synchronisée.`
        );
      } else {
        showToast('ok', `Onglet Dyad synchronisé — aucune dérive détectée (${next.totalCount} SaaS).`);
      }
      setCatalog(next);
    } catch {
      showToast('err', 'Impossible de joindre Google Sheets pour le moment.');
    } finally {
      setSyncing(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSaving(true);
    try {
      const isCreate = editingItem === 'NEW';
      const endpoint = isCreate
        ? '/api/dyad/studio'
        : `/api/dyad/studio/${encodeURIComponent((editingItem as DyadSaas).id)}`;
      const res = await fetch(endpoint, {
        method: isCreate ? 'POST' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as DyadStudioWriteResult & { error?: string };
      if (!res.ok) {
        setFormError(data.error || 'Échec de l’enregistrement.');
        setSaving(false);
        return;
      }

      // Optimistically update catalog from confirmed server result
      setCatalog((prev) => {
        const nextItems = isCreate
          ? [...prev.items, data.item].sort((a, b) => a.idNumber - b.idNumber)
          : prev.items.map((it) => (it.id === data.item.id ? data.item : it));
        const activeCount = nextItems.filter((it) => it.isActive).length;
        const categoryCounts: Record<string, number> = {};
        for (const it of nextItems) {
          categoryCounts[it.category] = (categoryCounts[it.category] || 0) + 1;
        }
        return {
          ...prev,
          items: nextItems,
          totalCount: nextItems.length,
          activeCount,
          categoryCounts,
          syncedAt: data.syncedAt,
          overridesCount:
            data.persistence === 'local-pending-webhook'
              ? prev.overridesCount + (isCreate || !prev.items.find((x) => x.id === data.item.id)?.hasLocalOverride ? 1 : 0)
              : prev.overridesCount,
        };
      });

      showToast(data.persistence === 'sheet' ? 'ok' : 'warn', data.message);
      setEditingItem(null);
    } catch {
      setFormError('Erreur réseau pendant l’enregistrement.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggleActive = async (item: DyadSaas) => {
    setTogglingId(item.id);
    try {
      const res = await fetch(`/api/dyad/studio/${encodeURIComponent(item.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !item.isActive }),
      });
      const data = (await res.json()) as DyadStudioWriteResult & { error?: string };
      if (!res.ok) {
        showToast('err', data.error || 'Échec du changement de statut.');
        return;
      }
      setCatalog((prev) => {
        const nextItems = prev.items.map((it) => (it.id === data.item.id ? data.item : it));
        return {
          ...prev,
          items: nextItems,
          activeCount: nextItems.filter((it) => it.isActive).length,
          syncedAt: data.syncedAt,
        };
      });
      showToast(data.persistence === 'sheet' ? 'ok' : 'warn', data.message);
    } finally {
      setTogglingId(null);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/studio/auth/logout', { method: 'POST' });
    router.push('/studio/login');
    router.refresh();
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('fr');
    return catalog.items.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      if (statusFilter === 'ACTIVE' && !item.isActive) return false;
      if (statusFilter === 'INACTIVE' && item.isActive) return false;
      if (!q) return true;
      return `${item.code} ${item.name} ${item.url} ${item.category} ${item.description}`
        .toLocaleLowerCase('fr')
        .includes(q);
    });
  }, [catalog.items, query, categoryFilter, statusFilter]);

  const syncedTimeLabel = useMemo(() => {
    const d = new Date(catalog.syncedAt);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }, [catalog.syncedAt]);

  return (
    <div className="relative min-h-screen flex flex-col">
      <DyadAmbientBg />

      {/* Top Studio Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <DyadMark size={28} animated />
              <span className="text-[14px] font-bold tracking-[0.18em] text-[var(--ink)]">
                DYAD
              </span>
            </Link>
            <span className="hidden sm:inline-block h-4 w-px bg-[var(--border-strong)]" />
            <span className="hidden sm:inline-block truncate font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Studio Back-Office · gid=1674239507
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSyncFromSheet}
              disabled={syncing}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[12px] font-medium text-[var(--ink)] hover:border-[var(--border-strong)] cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Sync from Sheet</span>
            </button>

            <button
              type="button"
              onClick={openCreate}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 text-[12px] font-medium text-[var(--accent-primary-ink)] hover:opacity-90 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Nouveau SaaS</span>
            </button>

            <ThemeToggle />

            <Link
              href="/"
              target="_blank"
              className="hidden md:inline-flex h-9 items-center gap-1 rounded-full border border-[var(--border)] px-3 text-[12px] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              <span>Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              title={`Déconnexion (${userEmail})`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-muted)] hover:border-red-500/40 hover:text-red-500 cursor-pointer"
              aria-label="Se déconnecter"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* Sync Architecture Banner */}
        <div
          className={`flex flex-col gap-2 rounded-2xl border px-4 py-3 text-[12.5px] sm:flex-row sm:items-center sm:justify-between ${
            catalog.writeEnabled
              ? 'border-emerald-500/30 bg-emerald-500/10 text-[var(--ink)]'
              : 'border-amber-500/30 bg-amber-500/10 text-[var(--ink)]'
          }`}
        >
          <div className="flex items-start sm:items-center gap-2.5">
            {catalog.writeEnabled ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
            )}
            <span>
              {catalog.writeEnabled ? (
                <>
                  <strong>Écriture bidirectionnelle active</strong> — chaque modification met à jour
                  directement l&apos;onglet <span className="font-mono">Dyad</span> (gid=1674239507).
                </>
              ) : (
                <>
                  <strong>Mode lecture live + cache local :</strong> ajoutez{' '}
                  <span className="font-mono text-[11px]">DYAD_APPS_SCRIPT_URL</span> et{' '}
                  <span className="font-mono text-[11px]">DYAD_APPS_SCRIPT_SECRET</span> (voir{' '}
                  <span className="font-mono text-[11px]">docs/google-apps-script/README.md</span>)
                  pour écrire directement dans Google Sheets.
                </>
              )}
            </span>
          </div>
          <span className="shrink-0 font-mono text-[10.5px] text-[var(--ink-muted)] tabular-nums">
            Hash {catalog.contentHash} · {syncedTimeLabel}
          </span>
        </div>

        {driftMessage && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2.5 text-[12.5px] text-[var(--ink)]">
            <span>{driftMessage}</span>
            <button onClick={() => setDriftMessage(null)} className="cursor-pointer">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {toast && (
          <div
            className={`rounded-xl border px-4 py-2.5 text-[12.5px] font-medium ${
              toast.kind === 'ok'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-[var(--ink)]'
                : toast.kind === 'warn'
                ? 'border-amber-500/30 bg-amber-500/10 text-[var(--ink)]'
                : 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300'
            }`}
          >
            {toast.text}
          </div>
        )}

        {/* KPI Row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="dyad-card rounded-2xl p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              Total SaaS
            </div>
            <div className="mt-1 font-mono text-3xl font-medium tabular-nums text-[var(--ink)]">
              {catalog.totalCount}
            </div>
          </div>
          <div className="dyad-card rounded-2xl p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              Actifs
            </div>
            <div className="mt-1 font-mono text-3xl font-medium tabular-nums text-emerald-600 dark:text-emerald-400">
              {catalog.activeCount}
            </div>
          </div>
          <div className="dyad-card rounded-2xl p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              Hors flux / Base
            </div>
            <div className="mt-1 font-mono text-3xl font-medium tabular-nums text-[var(--ink-secondary)]">
              {catalog.totalCount - catalog.activeCount}
            </div>
          </div>
          <div className="dyad-card rounded-2xl p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              Overrides locaux
            </div>
            <div className="mt-1 font-mono text-3xl font-medium tabular-nums text-[var(--accent-warm)]">
              {catalog.overridesCount}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrer par nom, ID, URL..."
              className="h-10 w-full rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] pl-10 pr-4 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-10 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-[12px] text-[var(--ink)] focus:outline-none"
            >
              <option value="ALL">Toutes catégories ({catalog.categoryCount})</option>
              {DYAD_CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} ({catalog.categoryCounts[c.name] || 0})
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'ACTIVE' | 'INACTIVE')}
              className="h-10 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-[12px] text-[var(--ink)] focus:outline-none"
            >
              <option value="ALL">Tous statuts</option>
              <option value="ACTIVE">Actifs uniquement</option>
              <option value="INACTIVE">Inactifs / Base</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="dyad-card overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)]/60 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">SaaS</th>
                  <th className="px-4 py-3">Catégorie</th>
                  <th className="px-4 py-3">URL</th>
                  <th className="px-4 py-3">Statut</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filteredItems.map((item) => {
                  const cat = getCategoryMeta(item.category);
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-[var(--surface-muted)]/35 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-[11px] tabular-nums text-[var(--ink-muted)] whitespace-nowrap">
                        {item.code}
                        {item.hasLocalOverride && (
                          <span
                            className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-amber-500"
                            title="Override local en attente de webhook Apps Script"
                          />
                        )}
                      </td>
                      <td className="px-4 py-3 font-medium text-[var(--ink)]">
                        <div className="flex items-center gap-2 min-w-[160px]">
                          {item.glyph && <span aria-hidden="true">{item.glyph}</span>}
                          <span className="truncate max-w-[240px]">{item.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)]">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: cat.accent }}
                          />
                          {cat.shortLabel}
                        </span>
                      </td>
                      <td className="px-4 py-3 max-w-[260px]">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex max-w-full items-center gap-1 font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:underline"
                          >
                            <span className="truncate">
                              {item.url.replace(/^https?:\/\//i, '')}
                            </span>
                            <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />
                          </a>
                        ) : (
                          <span className="font-mono text-[11px] text-red-500">
                            URL manquante
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleQuickToggleActive(item)}
                          disabled={togglingId === item.id}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50 ${
                            item.isActive
                              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                              : 'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.isActive ? 'bg-emerald-500' : 'bg-[var(--ink-muted)]/40'
                            }`}
                          />
                          {item.isActive ? 'Actif' : 'Base'}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-[11.5px] font-medium text-[var(--ink)] hover:border-[var(--border-strong)] cursor-pointer"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>Éditer</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="border-t border-[var(--border)] px-4 py-2.5 font-mono text-[11px] text-[var(--ink-muted)]">
            {filteredItems.length} entrée(s) affichée(s) sur {catalog.totalCount}
          </div>
        </div>
      </main>

      {/* Edit / Create Slide-Over Drawer */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Fermer l’éditeur"
            onClick={() => setEditingItem(null)}
            className="animate-dyad-fade fixed inset-0 bg-black/45 backdrop-blur-[2px] cursor-default"
          />
          <form
            onSubmit={handleSave}
            className="animate-dyad-drawer relative z-10 flex h-full w-full max-w-[600px] flex-col border-l border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {editingItem === 'NEW' ? 'Création · Onglet Dyad' : `Édition ${editingItem.code}`}
                </p>
                <h2 className="font-display text-2xl text-[var(--ink)]">
                  {editingItem === 'NEW' ? 'Nouveau micro-SaaS' : editingItem.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {formError && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-[12.5px] text-red-600 dark:text-red-300">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-4 gap-3">
                <div className="col-span-1 space-y-1">
                  <label className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                    Glyphe
                  </label>
                  <input
                    value={form.glyph || ''}
                    onChange={(e) => setForm({ ...form, glyph: e.target.value })}
                    placeholder="🧬"
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-center text-base text-[var(--ink)]"
                  />
                </div>
                <div className="col-span-3 space-y-1">
                  <label className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                    Nom du SaaS *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-[13.5px] text-[var(--ink)]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                  URL de l&apos;application (https://) *
                </label>
                <div className="flex gap-2">
                  <input
                    required
                    type="url"
                    value={form.url}
                    onChange={(e) => setForm({ ...form, url: e.target.value })}
                    placeholder="https://sites.google.com/view/..."
                    className="h-10 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-[12px] text-[var(--ink)]"
                  />
                  {form.url && /^https?:\/\//i.test(form.url) && (
                    <a
                      href={form.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                      title="Tester l’URL"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                    Catégorie *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-[12.5px] text-[var(--ink)]"
                  >
                    {DYAD_CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                    Capture verticale (URL optionnelle)
                  </label>
                  <input
                    value={form.screenshotUrl || ''}
                    onChange={(e) => setForm({ ...form, screenshotUrl: e.target.value })}
                    placeholder="/previews/2.webp ou https://..."
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-[11.5px] text-[var(--ink)]"
                  />
                </div>
              </div>

              <label className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/50 px-4 py-3 cursor-pointer">
                <div>
                  <span className="block text-[13px] font-medium text-[var(--ink)]">
                    Statut actif (is_active)
                  </span>
                  <span className="block text-[11px] text-[var(--ink-muted)]">
                    Mis en avant dans le filtre « Actifs » et le hero.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="h-4 w-4 accent-emerald-600"
                />
              </label>

              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-[13px] text-[var(--ink)]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                  Problème à résoudre
                </label>
                <textarea
                  rows={2}
                  value={form.problem}
                  onChange={(e) => setForm({ ...form, problem: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-[13px] text-[var(--ink)]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                  Job to be Done
                </label>
                <textarea
                  rows={2}
                  value={form.jobToBeDone}
                  onChange={(e) => setForm({ ...form, jobToBeDone: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-[13px] text-[var(--ink)]"
                />
              </div>

              {[1, 2, 3].map((n) => {
                const key = `businessValue${n}` as 'businessValue1' | 'businessValue2' | 'businessValue3';
                return (
                  <div key={n} className="space-y-1">
                    <label className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                      Business Value {n}
                    </label>
                    <input
                      value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-[13px] text-[var(--ink)]"
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-[var(--border)] px-6 py-4">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-full border border-[var(--border)] px-4 py-2.5 text-[12.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-[12.5px] font-medium text-[var(--accent-primary-ink)] hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? 'Enregistrement...' : 'Enregistrer'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
