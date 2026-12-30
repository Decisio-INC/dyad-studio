'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'mentions' | 'privacy' | null;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, type }) => {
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

  if (!isOpen || !type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-xs">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-neutral-200 overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100">
          <h3 className="text-base font-medium tracking-tight text-neutral-900">
            {type === 'mentions' ? 'Mentions Légales' : 'Politique de Confidentialité & Déontologie des Données'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-neutral-900 rounded-full hover:bg-neutral-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto text-xs text-neutral-600 space-y-4 leading-relaxed">
          {type === 'mentions' ? (
            <>
              <p>
                <strong>Éditeur du site :</strong> DYAD Studio S.A.S.<br />
                Venture studio international dédié à l’intelligence relationnelle humaine.<br />
                Contact : contact@dyad.studio
              </p>
              <p>
                <strong>Directeur de la publication :</strong> Direction Générale DYAD.
              </p>
              <p>
                <strong>Hébergement :</strong> Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA.<br />
                Base de données : Supabase Inc., infrastructures chiffrées conformes RGPD (Union Européenne).
              </p>
              <p>
                <strong>Propriété intellectuelle :</strong> L’ensemble des éléments constitutifs de ce site, marques, modèles de données, concepts de produits et publications scientifiques sont la propriété exclusive de DYAD Studio. Toute reproduction intégrale ou partielle sans consentement exprès est prohibée.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Engagement éthique de DYAD :</strong> La recherche en sciences relationnelles exige une probité absolue. DYAD applique le principe de minimisation stricte des données et d’anonymisation irréversible.
              </p>
              <p>
                <strong>Non-marchandisation des données affectives :</strong> Aucune donnée issue de nos applications ou questionnaires relationnels n’est vendue, cédée à des courtiers de données (data brokers) ou exploitée à des fins de ciblage publicitaire comportemental.
              </p>
              <p>
                <strong>Chiffrement & Sécurité :</strong> Toutes les communications sont chiffrées selon les standards TLS 1.3 avec chiffrement des données au repos (AES-256).
              </p>
              <p>
                <strong>Vos droits :</strong> Conformément au RGPD, vous disposez d’un droit d’accès, de rectification et d’effacement immédiat de vos données personnelles sur simple demande par email à privacy@dyad.studio.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-3 bg-[#F7F7F7] border-t border-neutral-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-neutral-950 text-white rounded-full text-xs font-medium hover:bg-neutral-800 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
