'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LegalModal } from '../modals/LegalModal';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'mentions' | 'privacy' | null>(null);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#EAEAEA] text-neutral-600">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-16 pb-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#EAEAEA]">
          
          {/* Brand & Signature Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-semibold text-xl tracking-[0.2em] text-[#171717] font-sans">
                DYAD
              </span>
            </Link>

            <p className="text-xs font-mono uppercase tracking-widest text-[#B6A18A]">
              HUMAN RELATIONSHIP INTELLIGENCE STUDIO
            </p>

            <p className="font-editorial italic text-base text-neutral-800 leading-snug">
              « Comprendre l’humain. Transformer les relations. »
            </p>

            <p className="text-xs text-neutral-500 max-w-sm leading-relaxed">
              Venture studio international dédié à la transformation des connaissances issues
              des sciences humaines en technologies et logiciels utiles.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block mb-2">
              PORTFOLIO DISPONIBLE
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://couple-moderne.fr" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 transition-colors">
                  Couple Moderne ↗
                </a>
              </li>
              <li>
                <a href="https://relatio.dyad.studio" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 transition-colors">
                  Relatio ↗
                </a>
              </li>
              <li>
                <a href="https://deeptalk.dyad.studio" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 transition-colors">
                  DeepTalk ↗
                </a>
              </li>
              <li>
                <a href="https://wingmate.dyad.studio" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 transition-colors">
                  Wingmate ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Legal Notices */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block mb-2">
              INFORMATIONS & RECHERCHE
            </span>
            <p className="text-xs text-neutral-600">
              Correspondance :{' '}
              <a href="mailto:contact@dyad.studio" className="text-neutral-950 hover:underline">
                contact@dyad.studio
              </a>
            </p>
            <p className="text-xs text-neutral-600">
              Recherche & Éthique :{' '}
              <a href="mailto:science@dyad.studio" className="text-neutral-950 hover:underline">
                science@dyad.studio
              </a>
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-neutral-800 hover:text-neutral-950 hover:underline font-medium"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-400" />
              </a>
              <button
                type="button"
                onClick={() => setLegalModal('mentions')}
                className="text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                Mentions Légales
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                Confidentialité
              </button>
              {/* Discreet Studio Link in Footer Navigation */}
              <Link
                href="/studio"
                className="text-neutral-400 hover:text-neutral-950 transition-colors"
              >
                Studio
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Subtle Discreet Studio Link */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-400 font-mono">
          <div>
            © {currentYear} DYAD Studio. Tous droits réservés. « Understanding Human Relationships. »
          </div>

          <div className="flex items-center gap-4">
            <span>Paris · Genève · New York</span>
            <span>·</span>
            {/* Extremely discreet Studio link */}
            <Link
              href="/studio"
              className="text-neutral-400 hover:text-neutral-900 transition-colors text-[11px] tracking-wider font-mono"
              title="Studio"
            >
              Studio
            </Link>
          </div>
        </div>

      </div>

      {/* Legal & Privacy Modals */}
      <LegalModal
        isOpen={Boolean(legalModal)}
        onClose={() => setLegalModal(null)}
        type={legalModal}
      />
    </footer>
  );
};
