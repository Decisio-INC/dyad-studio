'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Maximize2 } from 'lucide-react';

interface IPhoneMockupProps {
  productName: string;
  screenshotUrl: string;
  productUrl: string;
  onOpenInteractivePreview?: () => void;
  priority?: boolean;
}

export const IPhoneMockup: React.FC<IPhoneMockupProps> = ({
  productName,
  screenshotUrl,
  productUrl,
  onOpenInteractivePreview,
  priority = false,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative group mx-auto flex items-center justify-center select-none">
      {/* Outer Glow & Subtle Ambient Shadow */}
      <div className="absolute inset-0 bg-neutral-900/5 rounded-[60px] blur-2xl transform scale-95 transition-all duration-700 group-hover:scale-100 group-hover:bg-neutral-900/10" />

      {/* Main Chassis — Realistic Black Titanium iPhone */}
      <div 
        className="relative w-[280px] sm:w-[310px] md:w-[330px] aspect-[390/844] rounded-[52px] p-[10px] bg-[#0c0c0c] border border-[#262626] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.06)] transition-transform duration-500 ease-out group-hover:-translate-y-1"
        style={{
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.4), 0 0 0 1px #222222, inset 0 0 0 1px #1a1a1a',
        }}
      >
        {/* Hardware Buttons — Left Side */}
        {/* Action Button */}
        <div className="absolute -left-[2.5px] top-[115px] w-[2.5px] h-[24px] bg-[#1a1a1a] rounded-l-[2px] border-l border-[#333333]" />
        {/* Volume Up */}
        <div className="absolute -left-[2.5px] top-[155px] w-[2.5px] h-[48px] bg-[#1a1a1a] rounded-l-[2px] border-l border-[#333333]" />
        {/* Volume Down */}
        <div className="absolute -left-[2.5px] top-[215px] w-[2.5px] h-[48px] bg-[#1a1a1a] rounded-l-[2px] border-l border-[#333333]" />

        {/* Hardware Buttons — Right Side (Power Button) */}
        <div className="absolute -right-[2.5px] top-[170px] w-[2.5px] h-[72px] bg-[#1a1a1a] rounded-r-[2px] border-r border-[#333333]" />

        {/* Speaker Ear Slit */}
        <div className="absolute top-[5px] left-1/2 -translate-x-1/2 w-12 h-1 bg-[#1a1a1a] rounded-full z-30" />

        {/* Screen Bezel & Container */}
        <div className="relative w-full h-full rounded-[43px] overflow-hidden bg-white border border-neutral-900/10">
          
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[90px] h-[26px] bg-black rounded-full z-30 flex items-center justify-between px-3.5 shadow-md">
            {/* Front Camera Shimmer */}
            <div className="w-2.5 h-2.5 rounded-full bg-[#0a0f1d] ring-1 ring-[#1b263b]/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-blue-500/20 rounded-full" />
            </div>
            {/* Sensor Dot */}
            <div className="w-2 h-2 rounded-full bg-[#111111]" />
          </div>

          {/* Screenshot Container */}
          <div className="relative w-full h-full bg-[#FAFAFA] overflow-hidden">
            {!imageError ? (
              <Image
                src={screenshotUrl}
                alt={`Aperçu de ${productName}`}
                fill
                unoptimized
                priority={priority}
                loading={priority ? undefined : 'lazy'}
                sizes="(max-width: 768px) 310px, 330px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                onError={() => setImageError(true)}
              />
            ) : (
              /* Fallback High-Fidelity UI Presentation if custom WebP is pending */
              <div className="w-full h-full bg-white flex flex-col justify-between p-6 pt-16 text-neutral-900">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400">DYAD / PRODUCT</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B6A18A]" />
                  </div>
                  <h4 className="text-xl font-medium tracking-tight text-neutral-900">{productName}</h4>
                  <div className="h-[1px] w-8 bg-[#171717]" />
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    Interface logicielle développée par DYAD pour l’exploration des sciences relationnelles.
                  </p>
                </div>

                <div className="space-y-2 pt-8">
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100 text-[11px] text-neutral-600">
                    Protocole de mesure & modélisation active
                  </div>
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100 text-[11px] text-neutral-600">
                    Architecture validée par les sciences humaines
                  </div>
                </div>

                <div className="pt-6 pb-2">
                  <a
                    href={productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 bg-neutral-950 text-white text-xs font-medium rounded-full flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
                  >
                    <span>Ouvrir l’application</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* Subtle Glass Glare Reflection Line */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-40 z-20 mix-blend-overlay"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 45%, rgba(0,0,0,0.1) 50%, transparent 100%)'
              }}
            />

            {/* Bottom Home Indicator Bar */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/80 rounded-full z-30" />
          </div>

          {/* Hover Action Overlay for Quick Product Visit or Preview */}
          <div className="absolute inset-0 bg-neutral-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 z-30 p-6 text-center">
            <a
              href={productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-white text-neutral-950 rounded-full text-xs font-medium tracking-wide flex items-center gap-2 shadow-lg hover:bg-neutral-100 transition-transform hover:scale-105 active:scale-95"
            >
              <span>Accéder au produit</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {onOpenInteractivePreview && (
              <button
                type="button"
                onClick={onOpenInteractivePreview}
                className="px-4 py-2 bg-neutral-900/90 text-white/90 border border-white/20 rounded-full text-[11px] font-normal tracking-wide flex items-center gap-1.5 hover:bg-neutral-800 transition-colors"
              >
                <Maximize2 className="w-3 h-3" />
                <span>Aperçu interactif</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
