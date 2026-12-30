'use client';

import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HeroAbstractVisual } from '../hero-visual/HeroAbstractVisual';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col justify-between overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
        {/* Top Eyebrow Tag */}
        <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full border border-[#EAEAEA] bg-[#F7F7F7] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B6A18A]" />
          <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-neutral-600 font-medium">
            HUMAN RELATIONSHIP INTELLIGENCE STUDIO
          </span>
        </div>

        {/* Hero Grid: Typography on Left, Abstract Interactive Visualization on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Main Headline & Supporting Text */}
          <div className="lg:col-span-7 space-y-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-light tracking-[-0.03em] leading-[1.08] text-[#171717]">
              Comprendre l'humain.<br />
              <span className="font-editorial block text-neutral-900 mt-2 font-normal">
                Transformer les relations.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#777777] font-normal leading-relaxed max-w-2xl">
              Nous transformons les connaissances issues des sciences humaines en produits numériques,
              logiciels et technologies destinés à mieux comprendre les mécanismes de l’attraction,
              du désir, de l’intimité et des interactions sociales.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#produits"
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#171717] text-white rounded-full text-xs font-medium tracking-wide transition-all duration-300 hover:bg-neutral-800 hover:shadow-md active:scale-98"
              >
                <span>Découvrir nos produits</span>
                <ArrowRight className="w-4 h-4 text-neutral-300" />
              </a>

              <a
                href="#methodologie"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-transparent text-[#171717] border border-[#EAEAEA] rounded-full text-xs font-medium tracking-wide transition-all duration-300 hover:border-neutral-900 hover:bg-neutral-50"
              >
                <span>Comprendre notre approche</span>
              </a>
            </div>

            {/* Micro Metadata Studio Bar */}
            <div className="pt-8 border-t border-[#EAEAEA] grid grid-cols-3 gap-6 text-left">
              <div>
                <p className="text-[10px] font-mono tracking-widest uppercase text-[#777777]">Paradigme</p>
                <p className="text-xs font-medium text-[#171717] mt-1">Sciences Comportementales</p>
              </div>
              <div>
                <p className="text-[10px] font-mono tracking-widest uppercase text-[#777777]">Modèle</p>
                <p className="text-xs font-medium text-[#171717] mt-1">Venture Studio Indépendant</p>
              </div>
              <div>
                <p className="text-[10px] font-mono tracking-widest uppercase text-[#777777]">Périmètre</p>
                <p className="text-xs font-medium text-[#171717] mt-1">Recherche & Édition Logicielle</p>
              </div>
            </div>
          </div>

          {/* Abstract Editorial Visual evoking two interacting human entities */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="w-full max-w-md lg:max-w-none border border-[#EAEAEA] rounded-3xl p-4 bg-[#F7F7F7]/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <HeroAbstractVisual />
            </div>
          </div>

        </div>
      </div>

      {/* Discreet Bottom Scroll Indicator */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full pt-12 flex items-center justify-between text-neutral-400 text-xs font-mono">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B6A18A]" />
          DYAD STUDIO — PARIS & INTERNATIONAL
        </span>
        <a
          href="#studio"
          className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-neutral-900 transition-colors"
        >
          <span>DÉFILER</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
};
