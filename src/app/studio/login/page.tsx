'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, ArrowRight, KeyRound, Lock } from 'lucide-react';
import { DyadAmbientBg } from '@/components/dyad/DyadAmbientBg';
import { DyadMark } from '@/components/dyad/DyadMark';
import { ThemeToggle } from '@/components/dyad/ThemeToggle';

export default function StudioLoginPage() {
  const router = useRouter();
  const [passkey, setPasskey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/studio/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passkey }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || 'Code d’accès invalide.');
        setLoading(false);
        return;
      }
      router.push('/studio');
      router.refresh();
    } catch {
      setError('Erreur réseau lors de la connexion.');
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between p-6 sm:p-10">
      <DyadAmbientBg />

      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Retour au catalogue</span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="mx-auto my-auto w-full max-w-md space-y-7">
        <div className="flex flex-col items-center text-center space-y-3">
          <DyadMark size={42} animated />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            Studio Back-Office · Onglet Dyad
          </span>
          <h1 className="font-display text-4xl tracking-[-0.02em] text-[var(--ink)]">
            Accès administrateur
          </h1>
          <p className="text-[13.5px] text-[var(--ink-secondary)]">
            Saisissez votre clé <span className="font-mono text-xs">STUDIO_ADMIN_KEY</span>{' '}
            pour gérer les fiches, les URL et la synchronisation bidirectionnelle.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="dyad-card rounded-2xl p-7 space-y-5"
        >
          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-[12.5px] text-red-700 dark:text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-2">
            <label
              htmlFor="studio-passkey"
              className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
            >
              <KeyRound className="h-3 w-3" />
              <span>Clé / PIN d&apos;administration</span>
            </label>
            <input
              id="studio-passkey"
              type="password"
              required
              autoFocus
              value={passkey}
              onChange={(e) => setPasskey(e.target.value)}
              placeholder="••••••••••••••••"
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !passkey.trim()}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] text-[13px] font-medium text-[var(--accent-primary-ink)] transition-opacity hover:opacity-90 disabled:opacity-45 cursor-pointer"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{loading ? 'Vérification...' : 'Ouvrir le Studio'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>

        <p className="text-center font-mono text-[10px] text-[var(--ink-muted)]">
          Session signée HMAC-SHA256 · cookie HttpOnly · isolation stricte gid=1674239507
        </p>
      </div>

      <div className="text-center font-mono text-[10px] text-[var(--ink-muted)]">
        DYAD Venture Studio · Back-Office v3
      </div>
    </div>
  );
}
