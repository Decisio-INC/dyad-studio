'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import { DyadSaas } from '@/types/dyad';
import { getCategoryMeta } from '@/lib/dyad-categories';

interface VerticalPreviewFrameProps {
  item: DyadSaas;
  aspect?: '3/4' | '9/16';
  liveIframe?: boolean;
  priority?: boolean;
  showOpenButton?: boolean;
}

export const VerticalPreviewFrame: React.FC<VerticalPreviewFrameProps> = ({
  item,
  aspect = '3/4',
  liveIframe = false,
  priority = false,
  showOpenButton = false,
}) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const catMeta = getCategoryMeta(item.category);
  const domain = item.url
    ? item.url.replace(/^https?:\/\//i, '').replace(/\/$/, '')
    : 'apercu-dyad';
  const showImage = Boolean(item.screenshotUrl && failedUrl !== item.screenshotUrl);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] ${
        aspect === '9/16' ? 'aspect-[9/16]' : 'aspect-[3/4]'
      } flex flex-col`}
    >
      {/* Subtle Portrait Browser Chrome Top Bar */}
      <div className="flex h-7 shrink-0 items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-elevated)]/90 px-2.5">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-muted)]/35" />
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-muted)]/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-muted)]/18" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[9px] text-[var(--ink-muted)]">
          <Globe className="h-2.5 w-2.5 shrink-0 opacity-60" />
          <span className="truncate">{domain.replace(/^sites\.google\.com\/view\//i, '')}</span>
        </div>
        {item.url ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Ouvrir ${item.name}`}
            className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors shrink-0"
          >
            <ArrowUpRight className="h-3 w-3" />
          </a>
        ) : (
          <span className="w-3" />
        )}
      </div>

      {/* Viewport Content */}
      <div className="relative flex-1 overflow-hidden bg-[var(--bg-elevated)]">
        {liveIframe && item.url ? (
          <iframe
            src={item.url}
            title={`Aperçu en direct — ${item.name}`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            className="h-full w-full border-0 bg-white"
          />
        ) : showImage && item.screenshotUrl ? (
          <img
            src={item.screenshotUrl}
            alt={`Capture verticale de ${item.name}`}
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setFailedUrl(item.screenshotUrl)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          /* Editorial Portrait Fallback — NEVER renders a broken image */
          <div
            className="flex h-full w-full flex-col justify-between p-4"
            style={{
              backgroundImage: `radial-gradient(circle at 88% 12%, ${catMeta.accentSoft} 0%, transparent 56%), radial-gradient(circle at 12% 90%, ${catMeta.accentSoft} 0%, transparent 52%)`,
            }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {item.code}
                </span>
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-medium"
                  style={{
                    backgroundColor: catMeta.accentSoft,
                    color: 'var(--ink)',
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: catMeta.accent }}
                  />
                  {catMeta.shortLabel}
                </span>
              </div>

              <div className="pt-2">
                {item.glyph ? (
                  <span
                    className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-solid)] text-xl shadow-xs select-none"
                    aria-hidden="true"
                  >
                    {item.glyph}
                  </span>
                ) : (
                  <span
                    className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-solid)] font-mono text-xs font-semibold text-[var(--ink-secondary)] shadow-xs"
                    aria-hidden="true"
                  >
                    {item.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
                <h4 className="font-display text-[22px] leading-[1.08] tracking-[-0.01em] text-[var(--ink)] line-clamp-2">
                  {item.name}
                </h4>
              </div>

              <div
                className="h-[2px] w-8 rounded-full"
                style={{ backgroundColor: catMeta.accent }}
              />

              <p className="line-clamp-4 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                {item.description || item.problem}
              </p>
            </div>

            {/* Subtle mocked interface rhythm bars */}
            <div className="space-y-2 pt-3">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-solid)]/80 p-2.5">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Format portrait · aperçu
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.isActive ? 'bg-emerald-500' : 'bg-[var(--ink-muted)]/40'
                    }`}
                  />
                </div>
                <p className="line-clamp-2 text-[10px] leading-snug text-[var(--ink-secondary)]">
                  {item.jobToBeDone || item.businessValue1}
                </p>
              </div>

              {showOpenButton && item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-2 text-[11px] font-medium text-[var(--accent-primary-ink)] transition-opacity hover:opacity-90"
                >
                  <span>Ouvrir l&apos;outil</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
