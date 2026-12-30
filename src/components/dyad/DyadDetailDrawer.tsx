'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  Smartphone,
  X,
} from 'lucide-react';
import { DyadSaas } from '@/types/dyad';
import { getCategoryMeta } from '@/lib/dyad-categories';
import { VerticalPreviewFrame } from './VerticalPreviewFrame';

interface DyadDetailDrawerProps {
  item: DyadSaas | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  positionLabel?: string;
}

function formatDateFr(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const DyadDetailDrawer: React.FC<DyadDetailDrawerProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  positionLabel,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [liveModeId, setLiveModeId] = useState<string | null>(null);
  const copied = item !== null && copiedId === item.id;
  const liveIframe = item !== null && liveModeId === item.id;

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight' && hasNext && onNext) {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!item) return null;
  const catMeta = getCategoryMeta(item.category);

  const handleCopy = async () => {
    if (!item.url) return;
    const currentId = item.id;
    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(currentId);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === currentId ? null : prev));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dyad-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Fermer la fiche"
        onClick={onClose}
        className="animate-dyad-fade fixed inset-0 bg-black/45 backdrop-blur-[3px] cursor-default"
      />

      {/* Drawer Panel */}
      <div className="animate-dyad-drawer relative z-10 flex h-full w-full max-w-[820px] flex-col border-l border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5 font-mono text-[11px] text-[var(--ink-muted)]">
            <span className="tabular-nums font-medium text-[var(--ink)]">{item.code}</span>
            {positionLabel && (
              <>
                <span className="opacity-40">·</span>
                <span className="tabular-nums">{positionLabel}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Outil précédent"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Outil suivant"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="mx-1 h-4 w-px bg-[var(--border)]" />
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] cursor-pointer"
              aria-label="Fermer (Échap)"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Two-Column Layout */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
            {/* Left: Vertical 9:16 Front-Page Screenshot / Live Iframe */}
            <div className="md:col-span-5 space-y-3">
              <div className="mx-auto max-w-[270px] md:max-w-none">
                <VerticalPreviewFrame
                  item={item}
                  aspect="9/16"
                  liveIframe={liveIframe}
                  priority
                  showOpenButton={!liveIframe}
                />
              </div>

              {item.url && (
                <div className="mx-auto flex max-w-[270px] items-center justify-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-1 md:max-w-none">
                  <button
                    type="button"
                    onClick={() => setLiveModeId(null)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      !liveIframe
                        ? 'bg-[var(--bg-elevated)] text-[var(--ink)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Smartphone className="h-3 w-3" />
                    <span>Capture</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLiveModeId(item.id)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      liveIframe
                        ? 'bg-[var(--bg-elevated)] text-[var(--ink)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Eye className="h-3 w-3" />
                    <span>Site en direct</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right: Rich B2C Content */}
            <div className="md:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                    style={{
                      borderColor: catMeta.accentBorder,
                      backgroundColor: catMeta.accentSoft,
                      color: 'var(--ink)',
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: catMeta.accent }}
                    />
                    {item.category}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-secondary)]">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.isActive ? 'bg-emerald-500' : 'bg-[var(--ink-muted)]/40'
                      }`}
                    />
                    {item.isActive ? 'Actif' : 'Base'}
                  </span>
                </div>

                <h2
                  id="dyad-drawer-title"
                  className="font-display text-4xl leading-[1.05] tracking-[-0.02em] text-[var(--ink)] flex items-start gap-2.5"
                >
                  {item.glyph && (
                    <span className="text-3xl leading-tight select-none" aria-hidden="true">
                      {item.glyph}
                    </span>
                  )}
                  <span>{item.name}</span>
                </h2>

                <p className="text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  {item.description}
                </p>
              </div>

              {item.problem && (
                <section className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-4 space-y-1.5">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Le problème qu&apos;il règle
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[var(--ink)]">
                    {item.problem}
                  </p>
                </section>
              )}

              {item.jobToBeDone && (
                <section
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 space-y-1.5"
                  style={{ borderLeftWidth: '3px', borderLeftColor: catMeta.accent }}
                >
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Ce que vous obtenez (Job to be Done)
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[var(--ink)] font-medium">
                    {item.jobToBeDone}
                  </p>
                </section>
              )}

              {item.businessValues.length > 0 && (
                <section className="space-y-2.5">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Points clés &amp; valeur concrète
                  </h3>
                  <ul className="space-y-2">
                    {item.businessValues.map((val, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[13px] leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <span
                          className="mt-0.5 font-mono text-[10px] tabular-nums font-semibold shrink-0"
                          style={{ color: catMeta.accent }}
                        >
                          0{idx + 1}
                        </span>
                        <span>{val}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Compact Technical Telemetry */}
              <section className="border-t border-[var(--border)] pt-4">
                <dl className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]/50 px-3 py-2">
                    <dt className="font-mono text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Index feuille
                    </dt>
                    <dd className="mt-0.5 font-mono text-[11.5px] tabular-nums text-[var(--ink)]">
                      #{item.meta.index_sequentiel ?? item.id}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]/50 px-3 py-2">
                    <dt className="font-mono text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Mis à jour
                    </dt>
                    <dd className="mt-0.5 font-mono text-[11.5px] tabular-nums text-[var(--ink)]">
                      {formatDateFr(item.meta.updated_at || item.meta.created_at)}
                    </dd>
                  </div>
                  <div className="col-span-2 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]/50 px-3 py-2">
                    <dt className="font-mono text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                      ID Origine (onglet Dyad)
                    </dt>
                    <dd className="mt-0.5 font-mono text-[10.5px] text-[var(--ink-secondary)] break-all">
                      {item.meta.id_origine ?? 'Non renseigné'}
                    </dd>
                  </div>
                </dl>
              </section>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/95 px-5 py-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2.5">
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-3 text-[13px] font-medium text-[var(--accent-primary-ink)] transition-opacity hover:opacity-90"
              >
                <span>Ouvrir l&apos;application</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="flex flex-1 items-center justify-center rounded-full border border-[var(--border)] px-5 py-3 text-[13px] text-[var(--ink-muted)]">
                URL non disponible
              </span>
            )}

            <button
              type="button"
              onClick={handleCopy}
              disabled={!item.url}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 font-mono text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] disabled:opacity-40 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Copié</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>URL</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
