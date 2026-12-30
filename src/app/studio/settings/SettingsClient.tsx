'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminUser } from '@/lib/auth';
import {
  ShieldCheck,
  User,
  Database,
  Mail,
  LogOut,
  CheckCircle2,
  Server,
  Lock,
} from 'lucide-react';

interface SettingsClientProps {
  user: AdminUser;
  authorizedEmails: string[];
  supabaseConfigured: boolean;
}

export const SettingsClient: React.FC<SettingsClientProps> = ({
  user,
  authorizedEmails,
  supabaseConfigured,
}) => {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/studio/auth/logout', { method: 'POST' });
      router.push('/studio/login');
      router.refresh();
    } catch {
      router.push('/studio/login');
    }
  };

  return (
    <div className="space-y-10 max-w-4xl">
      {/* Header */}
      <div className="pb-6 border-b border-[#EAEAEA]">
        <span className="text-[10px] font-mono tracking-widest text-[#B6A18A] uppercase font-semibold">
          CONFIGURATION DU SYSTÈME
        </span>
        <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-[#171717] mt-1">
          Paramètres du Studio DYAD
        </h1>
        <p className="text-xs text-[#777777] mt-1">
          Habilitations des comptes, statut de la base de données et contrôle d'accès.
        </p>
      </div>

      {/* Account Info Card */}
      <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-6">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#B6A18A]" />
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold">
              COMPTE ADMINISTRATEUR ACTIF
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            SESSION VÉRIFIÉE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div>
            <span className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">
              Adresse email
            </span>
            <p className="font-mono font-medium text-neutral-900">{user.email}</p>
          </div>
          <div>
            <span className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">
              Rôle d’accès
            </span>
            <p className="font-mono text-neutral-700 capitalize">{user.role}</p>
          </div>
          <div>
            <span className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">
              Dernière authentification
            </span>
            <p className="font-mono text-neutral-500">
              {new Date(user.authenticatedAt).toLocaleString('fr-FR', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </p>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center gap-2 px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-full text-xs font-medium transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{loggingOut ? 'Déconnexion...' : 'Fermer la session studio'}</span>
          </button>
        </div>
      </div>

      {/* Database & Infrastructure Status */}
      <div className="p-8 bg-white border border-[#EAEAEA] rounded-3xl space-y-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[#B6A18A]" />
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold">
              INFRASTRUCTURE & PERSISTANCE
            </span>
          </div>
          <span
            className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase ${
              supabaseConfigured
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
            }`}
          >
            {supabaseConfigured ? 'Supabase Connecté' : 'Mode Local / Seed Actif'}
          </span>
        </div>

        <div className="space-y-4 text-xs text-neutral-600 leading-relaxed">
          <p>
            Le système DYAD fonctionne selon une architecture hybride à haute résilience :
          </p>
          <div className="p-4 bg-[#F7F7F7] rounded-2xl border border-[#EAEAEA] space-y-2 text-[11px] font-mono">
            <div className="flex items-center justify-between">
              <span className="text-neutral-500">PostgreSQL Supabase (Production) :</span>
              <span className={supabaseConfigured ? 'text-emerald-600 font-semibold' : 'text-neutral-400'}>
                {supabaseConfigured ? 'Opérationnel (TLS chiffré)' : 'En attente de clés .env.local'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-500">Persistance locale résiliente :</span>
              <span className="text-emerald-600 font-semibold">src/data/studio-store.json (Prêt)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-500">Protection des valeurs business (RLS) :</span>
              <span className="text-emerald-600 font-semibold">Activée (Strictement masquée)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Authorized Administrator Emails Card */}
      <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-6">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#B6A18A]" />
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold">
              EMAILS ADMINISTRATEURS HABILITÉS
            </span>
          </div>
          <span className="text-[10px] font-mono text-neutral-400">RESTRICTION STRICTE</span>
        </div>

        <p className="text-xs text-neutral-600 font-light leading-relaxed">
          Seules les adresses suivantes (ainsi que les comptes rattachés au domaine institutionnel <code className="text-neutral-900">@dyad.studio</code>) sont autorisées à se connecter via le lien magique :
        </p>

        <ul className="space-y-2">
          {authorizedEmails.map((email) => (
            <li
              key={email}
              className="flex items-center gap-2.5 p-3 bg-white border border-[#EAEAEA] rounded-xl text-xs font-mono text-neutral-800"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B6A18A] shrink-0" />
              <span>{email}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
