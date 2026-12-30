'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product, ProductInput, ProductStatus } from '@/types/database';
import { IPhonePreview } from './IPhonePreview';
import {
  Upload,
  ExternalLink,
  Save,
  CheckCircle,
  Eye,
  Trash2,
  AlertCircle,
  Lock,
  Globe,
  Sparkles,
} from 'lucide-react';

interface ProductFormProps {
  initialProduct?: Product;
  isEditing?: boolean;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  initialProduct,
  isEditing = false,
}) => {
  const router = useRouter();

  // Form State
  const [name, setName] = useState(initialProduct?.name || '');
  const [url, setUrl] = useState(initialProduct?.url || '');
  const [description, setDescription] = useState(initialProduct?.description || '');
  const [category, setCategory] = useState(initialProduct?.category || 'Intelligence Relationnelle');
  const [problem, setProblem] = useState(initialProduct?.problem || '');
  const [jobToBeDone, setJobToBeDone] = useState(initialProduct?.job_to_be_done || '');

  // Exactly Three Business Values (INTERNAL)
  const [businessValue1, setBusinessValue1] = useState(
    initialProduct?.business_value_1 || initialProduct?.business_values?.[0] || ''
  );
  const [businessValue2, setBusinessValue2] = useState(
    initialProduct?.business_value_2 || initialProduct?.business_values?.[1] || ''
  );
  const [businessValue3, setBusinessValue3] = useState(
    initialProduct?.business_value_3 || initialProduct?.business_values?.[2] || ''
  );

  // Exactly Three Customer Benefits (PUBLIC)
  const [customerBenefit1, setCustomerBenefit1] = useState(
    initialProduct?.customer_benefit_1 || initialProduct?.customer_benefits?.[0] || ''
  );
  const [customerBenefit2, setCustomerBenefit2] = useState(
    initialProduct?.customer_benefit_2 || initialProduct?.customer_benefits?.[1] || ''
  );
  const [customerBenefit3, setCustomerBenefit3] = useState(
    initialProduct?.customer_benefit_3 || initialProduct?.customer_benefits?.[2] || ''
  );

  // Screenshot & Display Order
  const [screenshotUrl, setScreenshotUrl] = useState(
    initialProduct?.screenshot_url || '/screenshots/couple-moderne.svg'
  );
  const [displayOrder, setDisplayOrder] = useState<number>(initialProduct?.display_order ?? 1);
  const [status, setStatus] = useState<ProductStatus>(initialProduct?.status || 'draft');

  // UI & Upload State
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  // File Upload Handler
  const handleFileUpload = async (file: File) => {
    setUploading(true);
    setErrorMessage(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/studio/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors du téléversement de la capture.');
      }

      setScreenshotUrl(data.url);
      setSuccessMessage('Capture d’écran téléversée et optimisée.');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Impossible de téléverser l’image.');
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

  // URL Validation
  const validateUrl = (testUrl: string): boolean => {
    try {
      new URL(testUrl);
      return true;
    } catch {
      return false;
    }
  };

  // Submission handler
  const handleSave = async (targetStatus?: ProductStatus) => {
    setErrorMessage(null);

    // Validation
    if (!name.trim()) {
      setErrorMessage('Le nom du produit est obligatoire.');
      return;
    }

    if (!url.trim() || !validateUrl(url)) {
      setErrorMessage('Une URL de produit valide est requise (ex: https://domaine.com).');
      return;
    }

    if (!jobToBeDone.trim()) {
      setErrorMessage('Le champ "Job to be done" est requis.');
      return;
    }

    if (!businessValue1.trim() || !businessValue2.trim() || !businessValue3.trim()) {
      setErrorMessage('Les trois valeurs business internes doivent être renseignées.');
      return;
    }

    if (!customerBenefit1.trim() || !customerBenefit2.trim() || !customerBenefit3.trim()) {
      setErrorMessage('Les trois bénéfices clients doivent être renseignés.');
      return;
    }

    setSubmitting(true);
    const finalStatus = targetStatus || status;

    const payload: ProductInput = {
      name: name.trim(),
      url: url.trim(),
      description: description.trim(),
      category: category.trim(),
      problem: problem.trim(),
      job_to_be_done: jobToBeDone.trim(),
      business_value_1: businessValue1.trim(),
      business_value_2: businessValue2.trim(),
      business_value_3: businessValue3.trim(),
      business_values: [businessValue1.trim(), businessValue2.trim(), businessValue3.trim()],
      customer_benefit_1: customerBenefit1.trim(),
      customer_benefit_2: customerBenefit2.trim(),
      customer_benefit_3: customerBenefit3.trim(),
      customer_benefits: [customerBenefit1.trim(), customerBenefit2.trim(), customerBenefit3.trim()],
      screenshot_url: screenshotUrl,
      display_order: Number(displayOrder) || 1,
      status: finalStatus,
    };

    try {
      const endpoint = isEditing && initialProduct?.id
        ? `/api/studio/products/${initialProduct.id}`
        : '/api/studio/products';

      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || 'Erreur lors de l’enregistrement du produit.');
      }

      setSuccessMessage(
        finalStatus === 'published'
          ? 'Produit publié avec succès sur le site DYAD.'
          : 'Brouillon enregistré avec succès.'
      );

      setTimeout(() => {
        router.push('/studio/products');
        router.refresh();
      }, 1000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Erreur inconnue lors de l’enregistrement.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!initialProduct?.id) return;
    const confirmDelete = window.confirm(
      `Êtes-vous certain de vouloir supprimer définitivement le produit « ${name || 'ce produit'} » ?\nCette action est irréversible et retirera le produit du catalogue.`
    );
    if (!confirmDelete) return;

    setSubmitting(true);
    try {
      const res = await fetch(`/api/studio/products/${initialProduct.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Erreur lors de la suppression.');
      }
      router.push('/studio/products');
    } catch (err: any) {
      setErrorMessage(err.message || 'Impossible de supprimer ce produit.');
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb & Status Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAEAEA]">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#B6A18A] uppercase font-semibold">
            {isEditing ? 'ÉDITION PRODUIT' : 'NOUVEAU PRODUIT'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-[#171717] mt-1">
            {name || 'Nouveau Produit Numérique'}
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/studio/products')}
            className="px-4 py-2 border border-[#EAEAEA] rounded-full text-xs font-medium text-neutral-600 hover:text-neutral-950 hover:bg-[#F7F7F7] transition-colors"
          >
            Annuler
          </button>

          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#EAEAEA] rounded-full text-xs font-medium text-neutral-700 hover:border-neutral-900 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-neutral-500" />
              <span>Tester le site</span>
            </a>
          )}

          <button
            type="button"
            disabled={submitting}
            onClick={() => handleSave('draft')}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F7F7F7] border border-[#EAEAEA] rounded-full text-xs font-medium text-neutral-800 hover:bg-neutral-200/60 transition-colors disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 text-neutral-500" />
            <span>Enregistrer brouillon</span>
          </button>

          <button
            type="button"
            disabled={submitting}
            onClick={() => handleSave('published')}
            className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#171717] text-white rounded-full text-xs font-medium tracking-wide shadow-xs hover:bg-neutral-800 transition-all active:scale-98 disabled:opacity-50"
          >
            <CheckCircle className="w-3.5 h-3.5 text-[#B6A18A]" />
            <span>{submitting ? 'Traitement...' : 'Publier le produit'}</span>
          </button>

          {isEditing && (
            <button
              type="button"
              disabled={submitting}
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-full text-xs font-medium hover:bg-red-100 hover:text-red-700 transition-colors disabled:opacity-50"
              title="Supprimer définitivement ce produit"
            >
              <Trash2 className="w-3.5 h-3.5 text-red-500" />
              <span>Supprimer</span>
            </button>
          )}
        </div>
      </div>

      {/* Notifications */}
      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-xs text-red-700 animate-fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-xs text-emerald-800 animate-fade-in">
          <CheckCircle className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Two-Column Workspace: Left Form, Right Live iPhone Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT COLUMN: Product Form */}
        <div className="lg:col-span-7 space-y-10">
          
          {/* SECTION: Identité Principale */}
          <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold">
                01 / IDENTITÉ FONDAMENTALE
              </span>
              <span className="text-[10px] font-mono text-neutral-400">CHAMPS OBLIGATOIRES</span>
            </div>

            {/* Field 1: Nom du produit */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-900 block">
                Nom du produit *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ex: Couple Moderne, Relatio, DeepTalk"
                className="w-full px-4 py-3 bg-white border border-[#EAEAEA] rounded-xl text-sm text-neutral-900 focus:border-neutral-900 focus:outline-hidden transition-colors"
              />
              <p className="text-[11px] text-neutral-500 font-light">
                Le nom officiel du produit numérique ou du logiciel.
              </p>
            </div>

            {/* Field 2: URL du produit */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-900 block">
                URL du produit *
              </label>
              <div className="relative">
                <input
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://mon-application.studio"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#EAEAEA] rounded-xl text-sm text-neutral-900 focus:border-neutral-900 focus:outline-hidden transition-colors font-mono"
                />
                <Globe className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
              </div>
              <p className="text-[11px] text-neutral-500 font-light">
                URL publique accessible de l’application ou du site.
              </p>
            </div>

            {/* Catégorie & Ordre */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-900 block">
                  Discipline ou Catégorie
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="ex: Psychologie conjugale, Systémique"
                  className="w-full px-4 py-2.5 bg-white border border-[#EAEAEA] rounded-xl text-xs text-neutral-900 focus:border-neutral-900 focus:outline-hidden transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-900 block">
                  Ordre d’affichage (Priorité)
                </label>
                <input
                  type="number"
                  min="1"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-2.5 bg-white border border-[#EAEAEA] rounded-xl text-xs text-neutral-900 focus:border-neutral-900 focus:outline-hidden transition-colors"
                />
              </div>
            </div>

            {/* Description courte */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-900 block">
                Description courte (optionnelle)
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Synthèse éditoriale du produit en 1 ou 2 phrases..."
                className="w-full px-4 py-2.5 bg-white border border-[#EAEAEA] rounded-xl text-xs text-neutral-900 focus:border-neutral-900 focus:outline-hidden transition-colors resize-y"
              />
            </div>
          </div>

          {/* SECTION: Field 2 — Le Problème */}
          <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold">
                02 / LE PROBLÈME
              </span>
              <span className="text-[10px] font-mono text-[#171717] uppercase font-bold">AFFICHAGE PUBLIC</span>
            </div>

            <p className="text-xs text-neutral-600 leading-relaxed font-light">
              La friction relationnelle, la difficulté ou le problème concret vécu par l'utilisateur que ce produit vient résoudre.
            </p>

            <textarea
              rows={3}
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="ex: L'accumulation silencieuse de reproches et le décalage d'attentes non formulées qui créent une charge mentale affective..."
              className="w-full px-4 py-3 bg-white border border-[#EAEAEA] rounded-xl text-sm text-neutral-900 focus:border-neutral-900 focus:outline-hidden transition-colors resize-y"
            />
          </div>

          {/* SECTION: Field 3 — Job to be done */}
          <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold">
                03 / JOB TO BE DONE
              </span>
              <span className="text-[10px] font-mono text-[#B6A18A] uppercase font-bold">OBLIGATOIRE</span>
            </div>

            <p className="text-xs text-neutral-600 leading-relaxed font-light">
              Quel est le problème concret, la motivation profonde ou la tâche que ce produit aide ses utilisateurs à accomplir ?
            </p>

            <textarea
              required
              rows={4}
              value={jobToBeDone}
              onChange={(e) => setJobToBeDone(e.target.value)}
              placeholder="ex: Permettre à une personne de mieux comprendre une situation relationnelle complexe et d'identifier différentes manières d'y répondre sans escalade émotionnelle."
              className="w-full px-4 py-3 bg-white border border-[#EAEAEA] rounded-xl text-sm text-neutral-900 focus:border-neutral-900 focus:outline-hidden transition-colors resize-y"
            />
          </div>

          {/* SECTION: Field 4 — Three Business Values (INTERNAL ONLY) */}
          <div className="p-8 bg-neutral-900 text-white rounded-3xl space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-[#B6A18A]" />
                <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                  04 / VALEURS BUSINESS STRATÉGIQUES
                </span>
              </div>
              <span className="text-[10px] font-mono tracking-wider text-[#B6A18A] uppercase font-bold">
                STRICTEMENT CONFIDENTIEL
              </span>
            </div>

            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Trois valeurs économiques ou stratégiques générées pour DYAD Studio (acquisition, récurrence, LTV, marge).
              Ces trois valeurs <strong className="text-white">ne sont jamais exposées publiquement</strong>.
            </p>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-mono text-neutral-300 block">
                  Valeur Business 1 *
                </label>
                <input
                  type="text"
                  required
                  value={businessValue1}
                  onChange={(e) => setBusinessValue1(e.target.value)}
                  placeholder="ex: Génération de revenus récurrents par abonnement premium B2C."
                  className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-xl text-xs text-white placeholder:text-neutral-500 focus:border-[#B6A18A] focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-neutral-300 block">
                  Valeur Business 2 *
                </label>
                <input
                  type="text"
                  required
                  value={businessValue2}
                  onChange={(e) => setBusinessValue2(e.target.value)}
                  placeholder="ex: Réduction du coût d'acquisition client par viralité organique."
                  className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-xl text-xs text-white placeholder:text-neutral-500 focus:border-[#B6A18A] focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-neutral-300 block">
                  Valeur Business 3 *
                </label>
                <input
                  type="text"
                  required
                  value={businessValue3}
                  onChange={(e) => setBusinessValue3(e.target.value)}
                  placeholder="ex: Constitution d'un jeu de données relationnelles propriétaire."
                  className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-xl text-xs text-white placeholder:text-neutral-500 focus:border-[#B6A18A] focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* SECTION: Field 5 — Three Customer Benefits (PUBLIC) */}
          <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#B6A18A]" />
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold">
                  05 / BÉNÉFICES CLIENTS CONCRETS
                </span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 uppercase">AFFICHAGE PUBLIC</span>
            </div>

            <p className="text-xs text-neutral-600 font-light leading-relaxed">
              Trois bénéfices tangibles vécus par l’utilisateur final. Ces trois points apparaissent directement sur la fiche produit publique.
            </p>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-mono text-neutral-700 block">
                  Bénéfice Client 1 *
                </label>
                <input
                  type="text"
                  required
                  value={customerBenefit1}
                  onChange={(e) => setCustomerBenefit1(e.target.value)}
                  placeholder="ex: Diagnostic relationnel objectif basé sur la recherche clinique."
                  className="w-full px-4 py-2.5 bg-white border border-[#EAEAEA] rounded-xl text-xs text-neutral-900 focus:border-neutral-900 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-neutral-700 block">
                  Bénéfice Client 2 *
                </label>
                <input
                  type="text"
                  required
                  value={customerBenefit2}
                  onChange={(e) => setCustomerBenefit2(e.target.value)}
                  placeholder="ex: Décodeur de reproches pour désamorcer les conflits récurrents."
                  className="w-full px-4 py-2.5 bg-white border border-[#EAEAEA] rounded-xl text-xs text-neutral-900 focus:border-neutral-900 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-neutral-700 block">
                  Bénéfice Client 3 *
                </label>
                <input
                  type="text"
                  required
                  value={customerBenefit3}
                  onChange={(e) => setCustomerBenefit3(e.target.value)}
                  placeholder="ex: Outils interactifs d'accords bilatéraux pour harmoniser le quotidien."
                  className="w-full px-4 py-2.5 bg-white border border-[#EAEAEA] rounded-xl text-xs text-neutral-900 focus:border-neutral-900 focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* SECTION: Screenshot Management & Upload */}
          <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold">
                06 / CAPTURE D'ÉCRAN MOBILE DU SITE
              </span>
              <span className="text-[10px] font-mono text-neutral-400">PORTRAIT 390 × 844</span>
            </div>

            {/* Drag and Drop Zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`p-8 border-2 border-dashed rounded-2xl text-center transition-all ${
                dragOver
                  ? 'border-neutral-900 bg-neutral-100'
                  : 'border-[#EAEAEA] bg-white hover:border-neutral-400'
              }`}
            >
              <Upload className="w-8 h-8 text-[#B6A18A] mx-auto mb-3" />
              <p className="text-xs font-medium text-neutral-800">
                Glissez-déposez une capture d’écran ici, ou parcourez vos fichiers
              </p>
              <p className="text-[10px] text-neutral-400 mt-1 font-mono">
                Formats acceptés : WebP, AVIF, PNG, SVG (Max 5 Mo)
              </p>

              <div className="mt-4">
                <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-neutral-950 text-white rounded-full text-xs font-medium hover:bg-neutral-800 transition-colors">
                  <span>Sélectionner une image</span>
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
                  Téléversement et optimisation en cours...
                </p>
              )}
            </div>

            {/* Current Screenshot URL or preset selector */}
            <div className="space-y-2 pt-2">
              <label className="text-[11px] font-mono text-neutral-600 block">
                URL de la capture d'écran active :
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={screenshotUrl}
                  onChange={(e) => setScreenshotUrl(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border border-[#EAEAEA] rounded-xl text-xs text-neutral-800 font-mono"
                />
                {screenshotUrl && (
                  <button
                    type="button"
                    onClick={() => setScreenshotUrl('')}
                    className="p-2 text-neutral-400 hover:text-red-600 transition-colors"
                    title="Effacer la capture"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Quick built-in presets */}
            <div className="pt-2">
              <span className="text-[10px] font-mono uppercase text-neutral-400 block mb-2">
                Captures studio prédéfinies :
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Couple Moderne', path: '/screenshots/couple-moderne.svg' },
                  { label: 'Relatio', path: '/screenshots/relatio.svg' },
                  { label: 'DeepTalk', path: '/screenshots/deeptalk.svg' },
                  { label: 'Wingmate', path: '/screenshots/wingmate.svg' },
                ].map((preset) => (
                  <button
                    key={preset.path}
                    type="button"
                    onClick={() => setScreenshotUrl(preset.path)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                      screenshotUrl === preset.path
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION: Publication Status & Summary */}
          <div className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold block">
              06 / STATUT DE PUBLICATION
            </span>

            <div className="grid grid-cols-3 gap-3">
              {[
                { val: 'draft', label: 'Brouillon (Draft)', desc: 'Invisible sur le site' },
                { val: 'published', label: 'Publié (Public)', desc: 'Visible sur dyad.studio' },
                { val: 'archived', label: 'Archivé', desc: 'Conservé hors-ligne' },
              ].map((s) => (
                <button
                  key={s.val}
                  type="button"
                  onClick={() => setStatus(s.val as ProductStatus)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    status === s.val
                      ? 'border-neutral-950 bg-white shadow-xs'
                      : 'border-[#EAEAEA] bg-white/60 hover:bg-white text-neutral-600'
                  }`}
                >
                  <p className="text-xs font-medium text-neutral-900">{s.label}</p>
                  <p className="text-[10px] text-neutral-500 font-mono mt-0.5">{s.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Save CTA Bar */}
          <div className="pt-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => router.push('/studio/products')}
                className="px-5 py-2.5 text-xs font-medium text-neutral-600 hover:text-neutral-950"
              >
                ← Retour au catalogue
              </button>

              {isEditing && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Supprimer ce produit</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleSave('draft')}
                className="px-5 py-2.5 border border-[#EAEAEA] bg-white rounded-full text-xs font-medium text-neutral-800 hover:bg-[#F7F7F7] transition-colors"
              >
                Enregistrer le brouillon
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() => handleSave('published')}
                className="px-7 py-2.5 bg-[#171717] text-white rounded-full text-xs font-medium tracking-wide shadow-xs hover:bg-neutral-800 transition-all active:scale-98"
              >
                {submitting ? 'Enregistrement...' : 'Publier le produit'}
              </button>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Sticky Live iPhone Preview */}
        <div className="lg:col-span-5 sticky top-24 space-y-6">
          <div className="p-6 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-semibold">
                  APERÇU IPHONE EN DIRECT
                </span>
              </div>
              <span className="text-[10px] font-mono text-neutral-400">SYNCHRONISATION IMMÉDIATE</span>
            </div>

            {/* The Live Black iPhone Mockup */}
            <div className="py-2">
              <IPhonePreview
                screenshotUrl={screenshotUrl}
                productUrl={url}
                productName={name}
              />
            </div>

            {/* Live Preview Summary Card */}
            <div className="p-4 bg-white rounded-2xl border border-[#EAEAEA] space-y-2 text-xs">
              <div className="flex items-center justify-between text-neutral-500 font-mono text-[10px]">
                <span>STATUT VISÉ :</span>
                <span className="uppercase font-bold text-neutral-900">{status}</span>
              </div>
              <div className="flex items-center justify-between text-neutral-500 font-mono text-[10px]">
                <span>ORDRE D’AFFICHAGE :</span>
                <span className="font-bold text-neutral-900">#0{displayOrder}</span>
              </div>
              <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-600">
                <span>Aperçu statique fidèle</span>
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#B6A18A] hover:underline"
                  >
                    <span>Ouvrir {name || 'le site'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-neutral-400">Pas d'URL</span>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
