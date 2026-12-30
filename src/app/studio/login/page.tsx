'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Zap, ShieldCheck } from 'lucide-react';

export default function StudioLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [autoLogging, setAutoLogging] = useState(false);

  // Direct login without password
  const performDirectLogin = async () => {
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/studio/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'admin@dyad.studio',
          passkey: 'dyad-admin-2026',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erreur d’accès direct.');
      }

      setAutoLogging(true);
      setTimeout(() => {
        router.push('/studio');
        router.refresh();
      }, 400);
    } catch (err: any) {
      setError(err.message || 'Erreur lors de l’accès.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col justify-between p-6 sm:p-12 font-sans select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-neutral-500 hover:text-neutral-950 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>RETOUR AU SITE PUBLIC</span>
        </Link>
        <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase text-neutral-400">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B6A18A]" />
          <span>DYAD STUDIO ACCESS</span>
        </div>
      </div>

      {/* Center Auth Card */}
      <div className="max-w-md w-full mx-auto space-y-8 text-center my-auto">
        <div className="w-14 h-14 rounded-full bg-[#F7F7F7] border border-[#EAEAEA] flex items-center justify-center mx-auto text-[#B6A18A] shadow-xs">
          <Lock className="w-6 h-6" />
        </div>

        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#B6A18A] font-semibold">
            PORTAIL D’ADMINISTRATION DIRECT
          </span>
          <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-[#171717] mt-1">
            DYAD Studio Management
          </h1>
          <p className="text-xs text-[#777777] mt-2 max-w-sm mx-auto leading-relaxed font-light">
            Espace d’administration pour paramétrer à la volée les SaaS, sites de théorie et métadonnées du studio.
          </p>
        </div>

        {autoLogging ? (
          <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-4 animate-fade-in text-center">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-medium text-neutral-900">
              Accès Studio Direct Confirmé
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed font-mono">
              Ouverture de la console d’administration...
            </p>
          </div>
        ) : (
          <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl text-left space-y-6 shadow-xs">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2.5 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-4">
              <div className="p-4 bg-white border border-[#EAEAEA] rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Accès Direct Sans Mot de Passe</span>
                </div>
                <p className="text-xs text-neutral-500 leading-relaxed font-light">
                  Ce portail est configuré pour un accès direct instantané afin de modifier les SaaS et théories sans barrière d’authentification.
                </p>
              </div>

              <button
                type="button"
                onClick={performDirectLogin}
                disabled={loading}
                className="w-full py-3.5 bg-[#171717] text-white rounded-xl text-xs font-medium tracking-wide shadow-xs hover:bg-black transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-[#B6A18A]" />
                <span>{loading ? 'Connexion en cours...' : 'Entrer directement dans le Studio'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
              </button>
            </div>

            <div className="pt-2 border-t border-[#EAEAEA] flex items-center justify-between text-[11px] font-mono text-neutral-400">
              <span>Session administrateur</span>
              <span>admin@dyad.studio</span>
            </div>
          </div>
        )}

        <div className="p-4 rounded-2xl bg-white border border-[#EAEAEA] text-left text-[11px] text-neutral-500 space-y-1 font-mono">
          <p className="font-semibold text-neutral-900">Paramétrage à la volée :</p>
          <p>• Produits SaaS (Couple Moderne, Relatio, DeepTalk, Wingmate)</p>
          <p>• Disciplines & Théories scientifiques</p>
          <p>• Noms, descriptions, URLs et bénéfices éditables en temps réel</p>
        </div>
      </div>

      {/* Bottom Info */}
      <div className="text-center text-[10px] font-mono text-neutral-400">
        DYAD HUMAN RELATIONSHIP INTELLIGENCE STUDIO • SYSTÈME D’EXPLOITATION DIRECT
      </div>
    </div>
  );
}
