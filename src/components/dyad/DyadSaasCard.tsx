'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DyadSaas } from '@/types/dyad';
import { getCategoryMeta } from '@/lib/dyad-categories';
import { VerticalPreviewFrame } from './VerticalPreviewFrame';

interface DyadSaasCardProps {
  item: DyadSaas;
  onSelect: (item: DyadSaas) => void;
  compact?: boolean;
}

export const DyadSaasCard: React.FC<DyadSaasCardProps> = ({
  item,
  onSelect,
  compact = false,
}) => {
  const catMeta = getCategoryMeta(item.category);

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className="dyad-card group flex flex-col justify-between rounded-2xl p-4 text-left cursor-pointer focus-visible:outline-[var(--accent-warm)]"
    >
      <div className="space-y-4">
        {/* Vertical Front-Page Screenshot Viewport */}
        <VerticalPreviewFrame item={item} aspect="3/4" />

        {/* Meta strip */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 font-mono text-[10px] tabular-nums tracking-wider text-[var(--ink-muted)]">
              {item.code}
            </span>
            {!compact && (
              <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/70 px-2 py-0.5 text-[10px] font-medium text-[var(--ink-secondary)]">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: catMeta.accent }}
                />
                <span className="truncate">{catMeta.shortLabel}</span>
              </span>
            )}
          </div>

          <span
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[9.5px] uppercase tracking-wider text-[var(--ink-muted)]"
            title={
              item.isActive
                ? 'Actif (is_active: true)'
                : 'Statut non renseigné dans la feuille'
            }
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.isActive ? 'bg-emerald-500' : 'bg-[var(--ink-muted)]/35'
              }`}
            />
            {item.isActive ? 'Actif' : 'Base'}
          </span>
        </div>

        {/* Title & B2C Summary */}
        <div className="space-y-1.5">
          <h3 className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] leading-snug">
            {item.glyph && (
              <span className="text-[15px] leading-none select-none" aria-hidden="true">
                {item.glyph}
              </span>
            )}
            <span className="truncate">{item.name}</span>
          </h3>
          <p className="line-clamp-2 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
            {item.description || item.problem}
          </p>
        </div>
      </div>

      {/* Bottom Action Row */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
        <span className="text-[11.5px] font-medium text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors">
          Voir la fiche →
        </span>
        {item.url ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--ink)] transition-all hover:border-transparent hover:bg-[var(--accent-primary)] hover:text-[var(--accent-primary-ink)]"
            aria-label={`Ouvrir ${item.name}`}
          >
            <span>Ouvrir</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        ) : (
          <span className="font-mono text-[10px] text-[var(--ink-muted)]">Hors ligne</span>
        )}
      </div>
    </article>
  );
};
