'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MediaAsset } from '@/types/database';
import { ConfirmModal } from '@/components/studio/ConfirmModal';
import {
  Upload,
  Trash2,
  Copy,
  Check,
  ExternalLink,
  Image as ImageIcon,
  Smartphone,
  Eye,
} from 'lucide-react';

interface MediaClientProps {
  initialAssets: MediaAsset[];
}

export const MediaClient: React.FC<MediaClientProps> = ({ initialAssets }) => {
  const [assets, setAssets] = useState<MediaAsset[]>(initialAssets);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MediaAsset | null>(null);
  const [previewAsset, setPreviewAsset] = useState<MediaAsset | null>(null);

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/studio/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur téléversement.');

      const newAsset: MediaAsset = {
        id: data.filename,
        name: data.filename,
        url: data.url,
        size_bytes: data.sizeBytes,
        created_at: new Date().toISOString(),
        dimensions: '390 × 844',
      };

      setAssets((prev) => [newAsset, ...prev]);
    } catch (err: any) {
      alert(err.message || 'Impossible de téléverser l’image.');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const copyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const executeDelete = async () => {
    if (!deleteTarget) return;

    try {
      const res = await fetch('/api/studio/media', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: deleteTarget.name }),
      });

      if (!res.ok) throw new Error('Erreur suppression.');

      setAssets((prev) => prev.filter((a) => a.id !== deleteTarget.id));
    } catch (err: any) {
      alert(err.message || 'Impossible de supprimer l’image.');
    } finally {
      setDeleteTarget(null);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} o`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAEAEA]">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#B6A18A] uppercase font-semibold">
            GESTION DES RESSOURCES
          </span>
          <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-[#171717] mt-1">
            Médiathèque des Captures d’Écrans
          </h1>
          <p className="text-xs text-[#777777] mt-1">
            Gérez les visuels mobiles haute fidélité injectés dans les mockups iPhone.
          </p>
        </div>

        <div className="text-xs font-mono text-neutral-500">
          Total : {assets.length} image{assets.length > 1 ? 's' : ''}
        </div>
      </div>

      {/* Upload Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`p-8 border-2 border-dashed rounded-3xl text-center transition-all ${
          dragOver
            ? 'border-neutral-900 bg-neutral-100'
            : 'border-[#EAEAEA] bg-[#F7F7F7] hover:border-neutral-400'
        }`}
      >
        <Upload className="w-8 h-8 text-[#B6A18A] mx-auto mb-3" />
        <p className="text-xs font-medium text-neutral-800">
          Glissez-déposez de nouvelles captures d’écrans ici
        </p>
        <p className="text-[10px] text-neutral-400 mt-1 font-mono">
          Formats conseillés : WebP, AVIF, SVG, PNG • Résolution : 390 × 844 px
        </p>

        <div className="mt-4">
          <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-neutral-950 text-white rounded-full text-xs font-medium hover:bg-neutral-800 transition-colors">
            <span>Téléverser un fichier</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/avif,image/svg+xml"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileUpload(e.target.files[0]);
                }
              }}
            />
          </label>
        </div>

        {uploading && (
          <p className="text-xs text-neutral-500 font-mono mt-3 animate-pulse">
            Traitement et enregistrement du média en cours...
          </p>
        )}
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="group relative bg-[#F7F7F7] border border-[#EAEAEA] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-neutral-400 hover:shadow-xs transition-all"
          >
            {/* Visual Thumbnail Area */}
            <div className="relative aspect-[390/600] w-full bg-white overflow-hidden p-2 flex items-center justify-center">
              <Image
                src={asset.url}
                alt={asset.name}
                fill
                unoptimized
                sizes="200px"
                className="object-cover object-top p-1 rounded-lg"
              />

              {/* Hover overlay with quick preview */}
              <div className="absolute inset-0 bg-neutral-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewAsset(asset)}
                  className="p-2 bg-white text-neutral-950 rounded-full hover:scale-110 transition-transform"
                  title="Agrandir l'image"
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
                <a
                  href={asset.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white text-neutral-950 rounded-full hover:scale-110 transition-transform"
                  title="Ouvrir dans un onglet"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Asset Meta */}
            <div className="p-3 bg-white border-t border-[#EAEAEA] space-y-1 text-[11px]">
              <p className="font-mono text-neutral-900 truncate font-medium" title={asset.name}>
                {asset.product_name || asset.name}
              </p>
              <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono">
                <span>{asset.dimensions || '390 × 844'}</span>
                <span>{formatSize(asset.size_bytes)}</span>
              </div>

              {/* Quick Actions */}
              <div className="pt-2 flex items-center justify-between border-t border-neutral-100 text-[10px]">
                <button
                  type="button"
                  onClick={() => copyUrl(asset.url, asset.id)}
                  className="inline-flex items-center gap-1 text-neutral-500 hover:text-neutral-950 transition-colors"
                >
                  {copiedId === asset.id ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-600">Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copier URL</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(asset)}
                  className="text-neutral-300 hover:text-red-600 transition-colors"
                  title="Supprimer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <ConfirmModal
          isOpen={Boolean(deleteTarget)}
          title="Supprimer cette capture ?"
          message={`Êtes-vous certain de vouloir supprimer l'image « ${deleteTarget.name} » ? Les produits utilisant cette capture devront être réassignés.`}
          confirmLabel="Supprimer"
          isDestructive
          onConfirm={executeDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {/* Lightbox Preview Modal */}
      {previewAsset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in"
          onClick={() => setPreviewAsset(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-sm w-full bg-white rounded-3xl p-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[390/844] w-full rounded-2xl overflow-hidden bg-neutral-100">
              <Image
                src={previewAsset.url}
                alt={previewAsset.name}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-neutral-600 font-mono">
              <span className="truncate max-w-[200px]">{previewAsset.name}</span>
              <button
                type="button"
                onClick={() => setPreviewAsset(null)}
                className="px-3 py-1 bg-neutral-900 text-white rounded-full text-xs"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
