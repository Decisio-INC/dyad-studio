'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Smartphone } from 'lucide-react';

interface IPhonePreviewProps {
  screenshotUrl?: string;
  productUrl?: string;
  productName?: string;
  compact?: boolean;
  className?: string;
}

export const IPhonePreview: React.FC<IPhonePreviewProps> = ({
  screenshotUrl,
  productUrl,
  productName = 'Produit sans titre',
  compact = false,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  // Compact Thumbnail mode for product tables and lists
  if (compact) {
    return (
      <div className={`relative w-12 h-24 rounded-lg p-[2px] bg-[#0c0c0c] border border-[#262626] shadow-sm flex-shrink-0 ${className}`}>
        {/* Compact Dynamic Island */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-black rounded-full z-20" />
        
        {/* Screen */}
        <div className="relative w-full h-full rounded-[6px] overflow-hidden bg-white">
          {screenshotUrl && !imageError ? (
            <Image
              src={screenshotUrl}
              alt={productName}
              fill
              unoptimized
              sizes="48px"
              className="object-cover object-top"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-neutral-400">
              <Smartphone className="w-3 h-3" />
            </div>
          )}
        </div>
      </div>
    );
  }

  // Full-scale realistic Black iPhone Mockup in portrait orientation
  return (
    <div className={`relative group mx-auto flex items-center justify-center select-none ${className}`}>
      {/* Chassis — Realistic Black Titanium iPhone */}
      <div 
        className="relative w-[280px] sm:w-[310px] aspect-[390/844] rounded-[48px] p-[9px] bg-[#0c0c0c] border border-[#262626] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.06)] transition-all duration-300"
        style={{
          boxShadow: '0 20px 50px -15px rgba(0, 0, 0, 0.35), 0 0 0 1px #222222, inset 0 0 0 1px #1a1a1a',
        }}
      >
        {/* Hardware Buttons — Left Side */}
        <div className="absolute -left-[2px] top-[110px] w-[2px] h-[22px] bg-[#1a1a1a] rounded-l-[1px] border-l border-[#333333]" />
        <div className="absolute -left-[2px] top-[145px] w-[2px] h-[44px] bg-[#1a1a1a] rounded-l-[1px] border-l border-[#333333]" />
        <div className="absolute -left-[2px] top-[200px] w-[2px] h-[44px] bg-[#1a1a1a] rounded-l-[1px] border-l border-[#333333]" />

        {/* Hardware Button — Right Side (Power Button) */}
        <div className="absolute -right-[2px] top-[160px] w-[2px] h-[64px] bg-[#1a1a1a] rounded-r-[1px] border-r border-[#333333]" />

        {/* Top Speaker Ear Slit */}
        <div className="absolute top-[4px] left-1/2 -translate-x-1/2 w-10 h-0.5 bg-[#1a1a1a] rounded-full z-30" />

        {/* Screen Frame Container */}
        <div className="relative w-full h-full rounded-[40px] overflow-hidden bg-white border border-neutral-900/10">
          
          {/* Dynamic Island */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[84px] h-[24px] bg-black rounded-full z-30 flex items-center justify-between px-3 shadow-xs">
            <div className="w-2 h-2 rounded-full bg-[#0a0f1d] ring-1 ring-[#1b263b]/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-blue-500/20 rounded-full" />
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
          </div>

          {/* Screenshot Display */}
          <div className="relative w-full h-full bg-[#FAFAFA] overflow-hidden">
            {screenshotUrl && !imageError ? (
              <Image
                src={screenshotUrl}
                alt={`Aperçu de ${productName}`}
                fill
                unoptimized
                sizes="310px"
                className="object-cover object-top transition-all duration-300"
                onError={() => setImageError(true)}
              />
            ) : (
              /* Fallback preview placeholder */
              <div className="w-full h-full bg-white flex flex-col justify-between p-6 pt-16 text-neutral-900">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400">APERÇU PRODUIT</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B6A18A]" />
                  </div>
                  <h4 className="text-lg font-medium tracking-tight text-neutral-900 line-clamp-2">
                    {productName || 'Nom du produit'}
                  </h4>
                  <div className="h-[1px] w-6 bg-[#171717]" />
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    Téléversez une capture d’écran mobile (390 × 844 px) pour afficher l’interface réelle du produit.
                  </p>
                </div>

                <div className="space-y-2 py-4">
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100 text-[10px] text-neutral-500 text-center font-mono">
                    Format recommandé : WebP / AVIF
                  </div>
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100 text-[10px] text-neutral-500 text-center font-mono">
                    Dimensions : 390 × 844 px
                  </div>
                </div>

                <div className="pt-4">
                  {productUrl ? (
                    <a
                      href={productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 bg-neutral-950 text-white text-xs font-medium rounded-full flex items-center justify-center gap-1.5 hover:bg-neutral-800 transition-colors"
                    >
                      <span>Tester l’URL</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <div className="w-full py-2 text-center text-xs text-neutral-400 font-mono">
                      URL non définie
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Subtle Screen Glare Gradient */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-30 z-20 mix-blend-overlay"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.05) 45%, rgba(0,0,0,0.1) 50%, transparent 100%)'
              }}
            />

            {/* Bottom Home Indicator Bar */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-black/80 rounded-full z-30" />
          </div>

          {/* Quick Hover Test Action */}
          {productUrl && (
            <div className="absolute inset-0 bg-neutral-950/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-2 z-30 p-4">
              <a
                href={productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white text-neutral-950 rounded-full text-xs font-medium flex items-center gap-1.5 shadow-md hover:bg-neutral-100 transition-transform active:scale-95"
              >
                <span>Ouvrir l’URL réelle</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-[10px] font-mono text-neutral-300 truncate max-w-[200px]">
                {productUrl}
              </span>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
