'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  X,
} from 'lucide-react';
import { DyadSaas } from '@/types/dyad';
import { getCategoryMeta } from '@/lib/dyad-categories';

interface DyadDetailDrawerProps {
  item: DyadSaas | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  positionLabel?: string;
}

function formatIsoDate(iso: string | null): string {
  if (!iso) return '—';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return '—';
  return parsed.toLocaleDateString('fr-FR', {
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
  const copied = item !== null && copiedId === item.id;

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

  const handleCopyUrl = async () => {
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
        aria-label="Fermer la fiche produit"
        onClick={onClose}
        className="animate-dyad-fade fixed inset-0 bg-black/70 backdrop-blur-[2px] cursor-default"
      />

      {/* Slide-over Panel */}
      <div className="animate-dyad-drawer relative z-10 flex h-full w-full max-w-[560px] flex-col border-l border-white/[0.1] bg-[#0C0C0E] shadow-2xl">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-[11px] tabular-nums text-[#71717A]">
              ID #{item.id.padStart(3, '0')}
            </span>
            {positionLabel && (
              <>
                <span className="text-[#27272A]">·</span>
                <span className="font-mono text-[11px] tabular-nums text-[#52525B]">
                  {positionLabel}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:text-[#FAFAFA] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Produit précédent"
              title="Précédent (←)"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:text-[#FAFAFA] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Produit suivant"
              title="Suivant (→)"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <div className="mx-1 h-4 w-px bg-white/[0.08]" />
            <button
              type="button"
              onClick={onClose}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:text-[#FAFAFA] cursor-pointer"
              aria-label="Fermer (Échap)"
              title="Fermer (Esc)"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
          {/* Identity Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                style={{
                  borderColor: catMeta.accentBorder,
                  backgroundColor: catMeta.accentSoft,
                  color: '#FAFAFA',
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: catMeta.accent }}
                />
                {item.category}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    item.isActive ? 'bg-emerald-400' : 'bg-[#52525B]'
                  }`}
                />
                {item.isActive ? 'Actif' : 'Statut non renseigné'}
              </span>
            </div>

            <div className="flex items-start gap-4">
              {item.glyph ? (
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#111113] text-2xl leading-none select-none"
                  aria-hidden="true"
                >
                  {item.glyph}
                </span>
              ) : (
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#111113] font-mono text-sm font-medium text-[#A1A1AA] select-none"
                  aria-hidden="true"
                >
                  {item.name.slice(0, 2).toUpperCase()}
                </span>
              )}

              <div className="min-w-0">
                <h2
                  id="dyad-drawer-title"
                  className="text-2xl font-medium tracking-[-0.02em] text-[#FAFAFA] leading-tight"
                >
                  {item.name}
                </h2>
                <p className="mt-1 text-xs text-[#71717A]">{item.thematique}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          {item.description && (
            <section className="space-y-2">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                Description
              </h3>
              <p className="text-[14px] leading-relaxed text-[#E4E4E7]">
                {item.description}
              </p>
            </section>
          )}

          {/* Problème à résoudre */}
          {item.problem && (
            <section className="rounded-xl border border-white/[0.08] bg-[#111113] p-4 space-y-2">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                Problème à résoudre
              </h3>
              <p className="text-[13px] leading-relaxed text-[#D4D4D8]">
                {item.problem}
              </p>
            </section>
          )}

          {/* Job to be Done */}
          {item.jobToBeDone && (
            <section
              className="rounded-xl border border-white/[0.08] bg-[#111113] p-4 space-y-2"
              style={{ borderLeftWidth: '2px', borderLeftColor: catMeta.accent }}
            >
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                Job to be Done
              </h3>
              <p className="text-[13px] leading-relaxed text-[#FAFAFA]">
                {item.jobToBeDone}
              </p>
            </section>
          )}

          {/* Business Value 1..3 */}
          {item.businessValues.length > 0 && (
            <section className="space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                Business Values ({item.businessValues.length})
              </h3>
              <ul className="space-y-2">
                {item.businessValues.map((value, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-white/[0.06] bg-[#111113]/70 px-3.5 py-3 text-[13px] leading-relaxed text-[#D4D4D8]"
                  >
                    <span
                      className="mt-0.5 font-mono text-[10px] tabular-nums shrink-0"
                      style={{ color: catMeta.accent }}
                    >
                      0{idx + 1}
                    </span>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Metadata from Autres champs bruts */}
          <section className="border-t border-white/[0.08] pt-5 space-y-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Métadonnées — Onglet Dyad
            </h3>
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-white/[0.06] bg-[#111113]/60 px-3 py-2.5">
                <dt className="font-mono text-[9px] uppercase tracking-wider text-[#71717A]">
                  index_sequentiel
                </dt>
                <dd className="mt-1 font-mono text-[12px] tabular-nums text-[#E4E4E7]">
                  {item.meta.index_sequentiel ?? item.id}
                </dd>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#111113]/60 px-3 py-2.5">
                <dt className="font-mono text-[9px] uppercase tracking-wider text-[#71717A]">
                  created_at
                </dt>
                <dd className="mt-1 font-mono text-[12px] tabular-nums text-[#E4E4E7]">
                  {formatIsoDate(item.meta.created_at)}
                </dd>
              </div>
              <div className="col-span-2 rounded-lg border border-white/[0.06] bg-[#111113]/60 px-3 py-2.5">
                <dt className="font-mono text-[9px] uppercase tracking-wider text-[#71717A]">
                  id_origine
                </dt>
                <dd className="mt-1 font-mono text-[11px] text-[#A1A1AA] break-all">
                  {item.meta.id_origine ?? 'Non renseigné'}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-white/[0.08] bg-[#09090B]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-2.5 text-[13px] font-medium text-[#09090B] transition-colors hover:bg-white"
              >
                <span>Ouvrir l&apos;application</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="flex flex-1 items-center justify-center rounded-lg border border-white/[0.08] px-4 py-2.5 text-[13px] text-[#71717A]">
                URL non disponible
              </span>
            )}

            <button
              type="button"
              onClick={handleCopyUrl}
              disabled={!item.url}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#111113] px-3.5 py-2.5 font-mono text-[11px] text-[#D4D4D8] transition-colors hover:border-[#27272A] hover:text-[#FAFAFA] disabled:opacity-40 cursor-pointer"
              title="Copier l'URL"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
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
