'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DyadSaas } from '@/types/dyad';
import { getCategoryMeta } from '@/lib/dyad-categories';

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
  const formattedId = `#${item.id.padStart(3, '0')}`;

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
      className="group relative flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111113] p-5 text-left transition-all duration-150 hover:border-[#27272A] hover:bg-[#141417] cursor-pointer focus-visible:outline-white/70"
    >
      {/* Top row: ID / Index + Category badge + Active status dot */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-[11px] tabular-nums text-[#71717A] shrink-0">
              {formattedId}
            </span>
            {!compact && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#A1A1AA] truncate max-w-[190px]"
                title={item.category}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: catMeta.accent }}
                />
                <span className="truncate">{catMeta.shortLabel}</span>
              </span>
            )}
          </div>

          <span
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider shrink-0"
            title={
              item.isActive
                ? 'Actif (is_active: true)'
                : 'Statut non renseigné dans Autres champs bruts'
            }
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.isActive ? 'bg-emerald-400/90' : 'bg-[#3F3F46]'
              }`}
            />
            <span className={item.isActive ? 'text-[#A1A1AA]' : 'text-[#52525B]'}>
              {item.isActive ? 'Actif' : 'Base'}
            </span>
          </span>
        </div>

        {/* Glyph + SaaS Name */}
        <div className="flex items-center gap-3">
          {item.glyph ? (
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#09090B] text-base leading-none select-none"
              aria-hidden="true"
            >
              {item.glyph}
            </span>
          ) : (
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#09090B] font-mono text-[11px] font-medium text-[#A1A1AA] select-none"
              aria-hidden="true"
            >
              {item.name.slice(0, 2).toUpperCase()}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-medium tracking-[-0.015em] text-[#FAFAFA] group-hover:text-white">
              {item.name}
            </h3>
            <p className="truncate font-mono text-[10px] text-[#71717A] mt-0.5">
              {item.url ? item.url.replace(/^https?:\/\//i, '').replace(/\/$/, '') : 'URL non disponible'}
            </p>
          </div>
        </div>

        {/* 1-line Summary */}
        <p className="line-clamp-2 text-[13px] leading-relaxed text-[#A1A1AA]">
          {item.description || item.problem}
        </p>

        {/* Business Value 1 Highlight */}
        {item.businessValue1 && (
          <div className="rounded-lg border border-white/[0.05] bg-[#09090B]/70 px-3 py-2.5">
            <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-[#71717A] mb-1">
              Business Value 01
            </span>
            <p className="line-clamp-2 text-[12px] leading-snug text-[#D4D4D8]">
              {item.businessValue1}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
        <span className="font-mono text-[10px] text-[#71717A] group-hover:text-[#A1A1AA] transition-colors">
          Inspecter la fiche →
        </span>

        {item.url ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] font-medium text-[#E4E4E7] transition-all hover:border-white/20 hover:bg-[#FAFAFA] hover:text-[#09090B]"
            aria-label={`Ouvrir ${item.name} dans un nouvel onglet`}
          >
            <span>Launch</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        ) : (
          <span className="font-mono text-[10px] text-[#52525B]">Offline</span>
        )}
      </div>
    </article>
  );
};
