import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth';
import { getAllStudioProducts } from '@/lib/studio-products';
import { StudioLayout } from '@/components/studio/StudioLayout';
import { IPhonePreview } from '@/components/studio/IPhonePreview';
import {
  PlusCircle,
  Layers,
  CheckCircle2,
  FileText,
  Archive,
  ExternalLink,
  Edit3,
  ArrowRight,
} from 'lucide-react';

export const metadata = {
  title: 'DYAD Studio — Tableau de bord',
  description: 'Gestion du portefeuille de produits numériques DYAD Studio.',
};

export const revalidate = 0; // Dynamic server component

export default async function StudioDashboardPage() {
  const admin = await verifyAdminSession();
  if (!admin) {
    redirect('/studio/login');
  }

  const products = await getAllStudioProducts();

  // Metrics
  const total = products.length;
  const published = products.filter(p => p.status === 'published').length;
  const draft = products.filter(p => p.status === 'draft').length;
  const archived = products.filter(p => p.status === 'archived').length;

  const latestProducts = [...products].sort(
    (a, b) => new Date(b.updated_at || 0).getTime() - new Date(a.updated_at || 0).getTime()
  ).slice(0, 6);

  return (
    <StudioLayout userEmail={admin.email}>
      <div className="space-y-12">
        {/* Top Headline & Quick Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#EAEAEA]">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#B6A18A] uppercase font-semibold">
              VENTURE STUDIO OS
            </span>
            <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-[#171717] mt-1">
              DYAD Studio
            </h1>
            <p className="text-sm text-[#777777] font-normal mt-1 leading-relaxed">
              Manage your digital product portfolio.
            </p>
          </div>

          <div>
            <Link
              href="/studio/products/new"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#171717] text-white rounded-full text-xs font-medium tracking-wide shadow-xs hover:bg-neutral-800 transition-all active:scale-98"
            >
              <PlusCircle className="w-4 h-4 text-[#B6A18A]" />
              <span>+ Nouveau produit</span>
            </Link>
          </div>
        </div>

        {/* Four Core KPI Indicators */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Products */}
          <div className="p-6 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-3">
            <div className="flex items-center justify-between text-neutral-500 text-xs font-mono">
              <span className="uppercase tracking-wider">TOTAL PRODUITS</span>
              <Layers className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="text-3xl sm:text-4xl font-light text-neutral-900 font-mono">
              {total}
            </div>
            <p className="text-[11px] text-neutral-500 font-light">
              Actifs numériques enregistrés
            </p>
          </div>

          {/* Published */}
          <div className="p-6 bg-white border border-[#EAEAEA] rounded-3xl space-y-3 shadow-xs">
            <div className="flex items-center justify-between text-emerald-700 text-xs font-mono">
              <span className="uppercase tracking-wider">PUBLIÉS (FRONT)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl sm:text-4xl font-light text-neutral-900 font-mono">
              {published}
            </div>
            <p className="text-[11px] text-neutral-500 font-light">
              Visibles sur le site public
            </p>
          </div>

          {/* Drafts */}
          <div className="p-6 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-3">
            <div className="flex items-center justify-between text-neutral-600 text-xs font-mono">
              <span className="uppercase tracking-wider">BROUILLONS</span>
              <FileText className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="text-3xl sm:text-4xl font-light text-neutral-900 font-mono">
              {draft}
            </div>
            <p className="text-[11px] text-neutral-500 font-light">
              En cours de conception
            </p>
          </div>

          {/* Archived */}
          <div className="p-6 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-3">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono">
              <span className="uppercase tracking-wider">ARCHIVÉS</span>
              <Archive className="w-4 h-4 text-neutral-300" />
            </div>
            <div className="text-3xl sm:text-4xl font-light text-neutral-900 font-mono">
              {archived}
            </div>
            <p className="text-[11px] text-neutral-400 font-light">
              Conservés hors-ligne
            </p>
          </div>
        </div>

        {/* Latest Products Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium tracking-tight text-neutral-900">
                Derniers produits mis à jour
              </h2>
              <p className="text-xs text-neutral-500">
                Vue d’ensemble des actifs récents et actions rapides.
              </p>
            </div>

            <Link
              href="/studio/products"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700 hover:text-neutral-950 transition-colors"
            >
              <span>Voir tout le catalogue ({total})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Products Table Card */}
          <div className="border border-[#EAEAEA] rounded-3xl overflow-hidden bg-white shadow-xs">
            {latestProducts.length === 0 ? (
              <div className="p-16 text-center space-y-3">
                <p className="text-sm text-neutral-500">Aucun produit dans le catalogue.</p>
                <Link
                  href="/studio/products/new"
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-900 font-medium hover:underline"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Créer le premier produit</span>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#EAEAEA] bg-[#FAFAFA] text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                      <th className="py-3 px-6">Aperçu</th>
                      <th className="py-3 px-6">Produit</th>
                      <th className="py-3 px-6">Statut</th>
                      <th className="py-3 px-6">Job To Be Done</th>
                      <th className="py-3 px-6">Mis à jour</th>
                      <th className="py-3 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAEAEA] text-xs">
                    {latestProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-[#F7F7F7]/60 transition-colors">
                        {/* iPhone Thumbnail */}
                        <td className="py-4 px-6">
                          <IPhonePreview
                            screenshotUrl={product.screenshot_url}
                            productName={product.name}
                            compact
                          />
                        </td>

                        {/* Name & URL */}
                        <td className="py-4 px-6">
                          <p className="font-medium text-neutral-900 text-sm">{product.name}</p>
                          <a
                            href={product.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-400 hover:text-neutral-700 font-mono text-[11px] truncate block max-w-xs mt-0.5"
                          >
                            {product.url}
                          </a>
                        </td>

                        {/* Status Badge */}
                        <td className="py-4 px-6">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase font-semibold ${
                              product.status === 'published'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : product.status === 'draft'
                                ? 'bg-neutral-100 text-neutral-700 border border-neutral-200'
                                : 'bg-neutral-50 text-neutral-400 border border-neutral-200'
                            }`}
                          >
                            {product.status === 'published'
                              ? 'Publié'
                              : product.status === 'draft'
                              ? 'Brouillon'
                              : 'Archivé'}
                          </span>
                        </td>

                        {/* Job to be done preview */}
                        <td className="py-4 px-6 max-w-sm">
                          <p className="text-neutral-600 line-clamp-2 leading-relaxed">
                            {product.job_to_be_done}
                          </p>
                        </td>

                        {/* Date */}
                        <td className="py-4 px-6 text-neutral-400 font-mono text-[11px] whitespace-nowrap">
                          {product.updated_at
                            ? new Date(product.updated_at).toLocaleDateString('fr-FR', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })
                            : '—'}
                        </td>

                        {/* Quick Actions */}
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            <a
                              href={product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 text-neutral-400 hover:text-neutral-900 rounded-lg hover:bg-neutral-100 transition-colors"
                              title="Ouvrir le site réel"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>

                            <Link
                              href={`/studio/products/${product.id}/edit`}
                              className="p-1.5 text-neutral-600 hover:text-neutral-950 rounded-lg hover:bg-neutral-100 transition-colors inline-flex items-center gap-1 font-medium"
                              title="Modifier le produit"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Éditer</span>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

      </div>
    </StudioLayout>
  );
}
