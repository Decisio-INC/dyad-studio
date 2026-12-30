'use client';

import React, { useEffect } from 'react';
import { X, ExternalLink, ShieldCheck } from 'lucide-react';

interface IframePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  productUrl: string;
}

export const IframePreviewModal: React.FC<IframePreviewModalProps> = ({
  isOpen,
  onClose,
  productName,
  productUrl,
}) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden flex flex-col h-[85vh] max-h-[850px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 bg-[#FAFAFA]">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-neutral-300" />
              <span className="w-3 h-3 rounded-full bg-neutral-300" />
              <span className="w-3 h-3 rounded-full bg-neutral-300" />
            </div>
            <div className="h-4 w-[1px] bg-neutral-200 mx-1" />
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B6A18A]" />
              <span className="truncate max-w-[200px] sm:max-w-xs">{productUrl}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 bg-white border border-neutral-200 rounded-full hover:bg-neutral-50 transition-colors"
            >
              <span>Ouvrir dans un onglet</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-neutral-900 rounded-full hover:bg-neutral-100 transition-colors"
              aria-label="Fermer l'aperçu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body / Iframe Container */}
        <div className="relative flex-1 w-full bg-neutral-50 overflow-hidden">
          <iframe
            src={productUrl}
            title={`Aperçu interactif de ${productName}`}
            className="w-full h-full border-0"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        </div>

        {/* Footer info notice */}
        <div className="px-6 py-2.5 bg-white border-t border-neutral-100 text-[11px] text-neutral-400 flex items-center justify-between">
          <span>DYAD Studio • Aperçu interactif à la demande</span>
          <span>Navigation isolée sandboxée</span>
        </div>
      </div>
    </div>
  );
};
