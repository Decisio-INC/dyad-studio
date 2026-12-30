'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Product, ProductStatus } from '@/types/database';
import { IPhonePreview } from '@/components/studio/IPhonePreview';
import { ConfirmModal } from '@/components/studio/ConfirmModal';
import {
  PlusCircle,
  Search,
  Filter,
  ExternalLink,
  Edit3,
  Trash2,
  Archive,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from 'lucide-react';

interface ProductsClientListProps {
  initialProducts: Product[];
}

export const ProductsClientList: React.FC<ProductsClientListProps> = ({
  initialProducts,
}) => {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ProductStatus>('all');
  const [sortBy, setSortBy] = useState<'order' | 'name' | 'date'>('order');

  // Modal State for Confirmations
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [statusActionTarget, setStatusActionTarget] = useState<{
    product: Product;
    nextStatus: ProductStatus;
  } | null>(null);

  const [message, setMessage] = useState<string | null>(null);
  const [loadingAction, setLoadingAction] = useState(false);

  // Filter & Sort logic
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.job_to_be_done.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'all' ? true : p.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'order') {
      return (a.display_order ?? 99) - (b.display_order ?? 99);
    }
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    // sortBy === 'date'
    return new Date(b.updated_at || 0).getTime() - new Date(a.updated_at || 0).getTime();
  });

  // Action: Toggle or change status
  const executeStatusChange = async (productId: string, nextStatus: ProductStatus) => {
    setLoadingAction(true);
    try {
      const res = await fetch(`/api/studio/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!res.ok) throw new Error('Erreur lors du changement de statut.');

      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, status: nextStatus } : p))
      );

      setMessage(`Statut mis à jour : ${nextStatus.toUpperCase()}`);
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      alert(err.message || 'Erreur');
    } finally {
      setLoadingAction(false);
      setStatusActionTarget(null);
    }
  };

  // Action: Delete product
  const executeDelete = async () => {
    if (!deleteTarget) return;
    setLoadingAction(true);

    try {
      const res = await fetch(`/api/studio/products/${deleteTarget.id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Erreur lors de la suppression.');

      setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setMessage(`Produit « ${deleteTarget.name} » supprimé.`);
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      alert(err.message || 'Impossible de supprimer le produit.');
    } finally {
      setLoadingAction(false);
      setDeleteTarget(null);
    }
  };

  // Action: Reorder (move up or down)
  const moveProductOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= sortedProducts.length) return;

    const listCopy = [...sortedProducts];
    const [moved] = listCopy.splice(index, 1);
    listCopy.splice(targetIdx, 0, moved);

    const orderedIds = listCopy.map((p) => p.id);

    // Optimistic UI update
    setProducts((prev) => {
      return prev.map((p) => {
        const idx = orderedIds.indexOf(p.id);
        return idx !== -1 ? { ...p, display_order: idx + 1 } : p;
      });
    });

    try {
      await fetch('/api/studio/products/reorder', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds }),
      });
      setMessage('Ordre d’affichage enregistré.');
      setTimeout(() => setMessage(null), 2000);
    } catch {
      console.warn('Reorder failed');
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-[#EAEAEA]">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#B6A18A] uppercase font-semibold">
            PORTFOLIO STUDIO
          </span>
          <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-[#171717] mt-1">
            Catalogue des Produits Numériques
          </h1>
          <p className="text-xs text-[#777777] mt-1">
            Gérez, organisez, publiez ou archivez les actifs logiciels créés par DYAD.
          </p>
        </div>

        <div>
          <Link
            href="/studio/products/new"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#171717] text-white rounded-full text-xs font-medium tracking-wide shadow-xs hover:bg-neutral-800 transition-all active:scale-98"
          >
            <PlusCircle className="w-4 h-4 text-[#B6A18A]" />
            <span>Nouveau produit</span>
          </Link>
        </div>
      </div>

      {/* Feedback banner */}
      {message && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-800 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* Search, Filter & Sort Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 bg-[#F7F7F7] border border-[#EAEAEA] rounded-2xl">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par nom, mot-clé ou catégorie..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-[#EAEAEA] rounded-xl text-xs text-neutral-900 focus:border-neutral-900 focus:outline-hidden"
          />
          <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3" />
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {[
            { id: 'all', label: 'Tous' },
            { id: 'published', label: 'Publiés' },
            { id: 'draft', label: 'Brouillons' },
            { id: 'archived', label: 'Archivés' },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setStatusFilter(pill.id as any)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                statusFilter === pill.id
                  ? 'bg-[#171717] text-white shadow-xs'
                  : 'bg-white border border-[#EAEAEA] text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-neutral-500 font-mono text-[11px] shrink-0">Trier par :</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 bg-white border border-[#EAEAEA] rounded-xl text-xs text-neutral-800 focus:border-neutral-900 focus:outline-hidden cursor-pointer"
          >
            <option value="order">Ordre d’affichage (#1, #2...)</option>
            <option value="name">Nom alphabétique</option>
            <option value="date">Date de mise à jour</option>
          </select>
        </div>
      </div>

      {/* Product List Table Card */}
      <div className="border border-[#EAEAEA] rounded-3xl overflow-hidden bg-white shadow-xs">
        {sortedProducts.length === 0 ? (
          <div className="p-16 text-center space-y-3">
            <p className="text-sm text-neutral-500">Aucun produit ne correspond à votre recherche.</p>
            {searchQuery || statusFilter !== 'all' ? (
              <button
                onClick={() => { setSearchQuery(''); setStatusFilter('all'); }}
                className="text-xs text-[#B6A18A] hover:underline font-mono"
              >
                Réinitialiser les filtres
              </button>
            ) : null}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EAEAEA] bg-[#FAFAFA] text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                  <th className="py-3 px-4 w-12 text-center">Ordre</th>
                  <th className="py-3 px-4 w-16">Aperçu</th>
                  <th className="py-3 px-6">Produit</th>
                  <th className="py-3 px-4">Statut</th>
                  <th className="py-3 px-6">Bénéfices clients & Job</th>
                  <th className="py-3 px-4">Mis à jour</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA] text-xs">
                {sortedProducts.map((product, idx) => (
                  <tr key={product.id} className="hover:bg-[#F7F7F7]/60 transition-colors group">
                    {/* Reorder Buttons */}
                    <td className="py-4 px-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveProductOrder(idx, 'up')}
                          className="p-1 text-neutral-300 hover:text-neutral-900 disabled:opacity-20"
                          title="Monter"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-[11px] font-semibold text-neutral-700">
                          #{product.display_order ?? idx + 1}
                        </span>
                        <button
                          type="button"
                          disabled={idx === sortedProducts.length - 1}
                          onClick={() => moveProductOrder(idx, 'down')}
                          className="p-1 text-neutral-300 hover:text-neutral-900 disabled:opacity-20"
                          title="Descendre"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                      </div>
                    </td>

                    {/* iPhone Thumbnail */}
                    <td className="py-4 px-4">
                      <IPhonePreview
                        screenshotUrl={product.screenshot_url}
                        productName={product.name}
                        compact
                      />
                    </td>

                    {/* Product Name & URL */}
                    <td className="py-4 px-6 max-w-[200px]">
                      <p className="font-medium text-neutral-900 text-sm">{product.name}</p>
                      <span className="text-[10px] font-mono text-[#B6A18A] uppercase block mt-0.5">
                        {product.category || 'Intelligence Relationnelle'}
                      </span>
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-neutral-700 font-mono text-[11px] truncate block mt-1"
                      >
                        {product.url}
                      </a>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4 whitespace-nowrap">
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

                    {/* Benefits & Job To Be Done */}
                    <td className="py-4 px-6 max-w-sm">
                      <p className="text-neutral-700 font-normal line-clamp-1 text-xs">
                        {product.job_to_be_done}
                      </p>
                      <div className="mt-1 flex items-center gap-1.5 text-[10px] font-mono text-neutral-400">
                        <span>3 bénéfices clients définis</span>
                        <span>•</span>
                        <span className="text-[#B6A18A]">Valeurs business protégées</span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-4 text-neutral-400 font-mono text-[11px] whitespace-nowrap">
                      {product.updated_at
                        ? new Date(product.updated_at).toLocaleDateString('fr-FR', {
                            day: '2-digit',
                            month: 'short',
                          })
                        : '—'}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Quick Status Toggles */}
                        {product.status === 'published' ? (
                          <button
                            type="button"
                            onClick={() =>
                              setStatusActionTarget({ product, nextStatus: 'draft' })
                            }
                            className="p-1.5 text-neutral-500 hover:text-amber-600 rounded-lg hover:bg-neutral-100"
                            title="Dépublier (Basculer en brouillon)"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setStatusActionTarget({ product, nextStatus: 'published' })
                            }
                            className="p-1.5 text-neutral-500 hover:text-emerald-600 rounded-lg hover:bg-neutral-100"
                            title="Publier sur le site public"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {product.status !== 'archived' && (
                          <button
                            type="button"
                            onClick={() =>
                              setStatusActionTarget({ product, nextStatus: 'archived' })
                            }
                            className="p-1.5 text-neutral-400 hover:text-neutral-900 rounded-lg hover:bg-neutral-100"
                            title="Archiver"
                          >
                            <Archive className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-neutral-400 hover:text-neutral-900 rounded-lg hover:bg-neutral-100"
                          title="Prévisualiser le site réel"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <Link
                          href={`/studio/products/${product.id}/edit`}
                          className="p-1.5 text-neutral-700 hover:text-neutral-950 rounded-lg hover:bg-neutral-100"
                          title="Modifier"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          className="p-1.5 text-neutral-300 hover:text-red-600 rounded-lg hover:bg-red-50"
                          title="Supprimer définitivement"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <ConfirmModal
          isOpen={Boolean(deleteTarget)}
          title="Supprimer ce produit ?"
          message={`Êtes-vous sûr de vouloir supprimer définitivement le produit « ${deleteTarget.name} » ? Cette action est irréversible et supprimera le produit du front-office et de la base de données.`}
          confirmLabel="Supprimer"
          isDestructive
          onConfirm={executeDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {/* Status Change Confirmation Modal */}
      {statusActionTarget && (
        <ConfirmModal
          isOpen={Boolean(statusActionTarget)}
          title={
            statusActionTarget.nextStatus === 'published'
              ? 'Publier le produit ?'
              : statusActionTarget.nextStatus === 'draft'
              ? 'Dépublier le produit ?'
              : 'Archiver le produit ?'
          }
          message={
            statusActionTarget.nextStatus === 'published'
              ? `Le produit « ${statusActionTarget.product.name} » deviendra immédiatement visible par tous les visiteurs sur le site public dyad.studio.`
              : statusActionTarget.nextStatus === 'draft'
              ? `Le produit « ${statusActionTarget.product.name} » sera retiré du site public et conservé comme brouillon.`
              : `Le produit « ${statusActionTarget.product.name} » sera archivé et masqué du site public.`
          }
          confirmLabel={
            statusActionTarget.nextStatus === 'published'
              ? 'Publier'
              : statusActionTarget.nextStatus === 'draft'
              ? 'Dépublier'
              : 'Archiver'
          }
          isDestructive={statusActionTarget.nextStatus !== 'published'}
          onConfirm={() =>
            executeStatusChange(
              statusActionTarget.product.id,
              statusActionTarget.nextStatus
            )
          }
          onCancel={() => setStatusActionTarget(null)}
        />
      )}
    </div>
  );
};
