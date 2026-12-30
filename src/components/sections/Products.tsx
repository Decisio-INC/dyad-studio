'use client';

import React, { useState } from 'react';
import { Product } from '@/types/database';
import { IPhoneMockup } from '../iphone-mockup/IPhoneMockup';
import { IframePreviewModal } from '../modals/IframePreviewModal';
import { ExternalLink, CheckCircle2, Target, Eye, Sparkles, AlertCircle } from 'lucide-react';

const DEFAULT_PROBLEMS: Record<string, string> = {
  'couple-moderne': "L'accumulation silencieuse de reproches et le décalage d'attentes non formulées qui créent une charge mentale affective et usent le couple au quotidien.",
  'relatio': "La répétition inconsciente de schémas d'attachement anxieux ou évitants qui sabotent les relations et entretiennent une insécurité affective.",
  'deeptalk': "L'érosion de l'intimité causée par des échanges réduits à la simple intendance logistique et la difficulté d'engager des conversations vulnérables et authentiques.",
  'wingmate': "L'anxiété d'approche lors des premières rencontres et le recours contre-productif à des scripts de séduction artificiels qui détruisent la confiance réciproque.",
};

interface ProductsProps {
  products: Product[];
}

export const Products: React.FC<ProductsProps> = ({ products }) => {
  const [selectedPreview, setSelectedPreview] = useState<{ name: string; url: string } | null>(null);

  return (
    <section id="produits" className="py-28 sm:py-36 bg-white border-t border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20 sm:mb-28">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] text-[#B6A18A] uppercase">04 / NOS PRODUITS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-[-0.03em] text-[#171717] leading-tight">
            Des idées scientifiques aux produits numériques.
          </h2>
          <p className="text-base sm:text-lg text-[#777777] font-normal mt-5 leading-relaxed">
            Nous concevons et développons des produits digitaux qui répondent à des problématiques humaines concrètes.
            Chaque produit est un actif logiciel indépendant, fondé sur la recherche et bâti pour durer.
          </p>
        </div>

        {/* Empty State if no published products */}
        {products.length === 0 ? (
          <div className="p-16 text-center border border-dashed border-[#EAEAEA] rounded-3xl bg-[#F7F7F7]/60 max-w-2xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-white border border-[#EAEAEA] flex items-center justify-center mx-auto mb-4 text-[#B6A18A]">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-neutral-900 tracking-tight">
              Déploiements en cours de validation
            </h3>
            <p className="text-sm text-[#777777] mt-2 leading-relaxed">
              Le studio DYAD finalise actuellement la publication de ses prochains produits logiciels.
              Revenez très prochainement pour découvrir nos nouveaux déploiements.
            </p>
          </div>
        ) : (
          /* Alternating Left / Right Product Presentations */
          <div className="space-y-32 sm:space-y-40">
            {products.map((product, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={product.id}
                  className="relative group border-b border-[#EAEAEA] pb-28 sm:pb-36 last:border-b-0 last:pb-0"
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}>
                    
                    {/* PHONE: Left on even index, Right on odd index */}
                    <div className={`lg:col-span-5 flex justify-center ${
                      isEven ? '' : 'lg:col-start-8'
                    }`}>
                      <div className="w-full max-w-[340px]">
                        <IPhoneMockup
                          productName={product.name}
                          screenshotUrl={product.screenshot_url}
                          productUrl={product.url}
                          onOpenInteractivePreview={() =>
                            setSelectedPreview({ name: product.name, url: product.url })
                          }
                          priority={index === 0}
                        />
                      </div>
                    </div>

                    {/* CONTENT: Right on even index, Left on odd index */}
                    <div className={`lg:col-span-7 space-y-8 ${
                      isEven ? '' : 'lg:col-start-1 lg:row-start-1'
                    }`}>
                      
                      {/* Product Header Meta */}
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-[11px] font-mono tracking-widest text-[#B6A18A] uppercase font-semibold">
                            PRODUIT 0{index + 1}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-neutral-300" />
                          <span className="text-[11px] font-mono tracking-wider text-[#777777] uppercase">
                            {product.category || 'Logiciel & Intelligence Relationnelle'}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-[#171717]">
                          {product.name}
                        </h3>

                        <p className="text-xs font-mono text-[#777777] mt-1 tracking-wider">
                          {product.url.replace(/^https?:\/\//, '')}
                        </p>
                      </div>

                      {/* Problème à Résoudre Box */}
                      <div className="p-4 sm:p-5 bg-[#FAFAFA] border-l-2 border-[#171717] rounded-r-2xl space-y-1.5">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#171717] font-semibold">
                          <AlertCircle className="w-3.5 h-3.5 text-[#171717]" />
                          <span>PROBLÈME À RÉSOUDRE</span>
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                          {product.problem || DEFAULT_PROBLEMS[product.slug] || "Friction relationnelle identifiée et modélisée par le studio."}
                        </p>
                      </div>

                      {/* Job To Be Done Box */}
                      <div className="p-5 sm:p-6 bg-[#F7F7F7] border-l-2 border-[#B6A18A] rounded-r-2xl space-y-2">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-900 font-medium">
                          <Target className="w-3.5 h-3.5 text-[#B6A18A]" />
                          <span>JOB TO BE DONE</span>
                        </div>
                        <p className="text-sm text-neutral-700 leading-relaxed font-normal">
                          {product.job_to_be_done}
                        </p>
                      </div>

                      {/* Three Customer Benefits ONLY (1 line per benefit) */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-mono uppercase tracking-widest text-[#777777]">
                          3 BÉNÉFICES CLIENTS FONDAMENTAUX
                        </h4>

                        <div className="space-y-2.5">
                          {Array.isArray(product.customer_benefits) &&
                            product.customer_benefits.map((benefit, bIdx) => (
                              <div
                                key={bIdx}
                                className="flex items-start gap-3 p-3.5 bg-white border border-[#EAEAEA] rounded-xl text-xs sm:text-sm text-neutral-800 leading-relaxed hover:border-neutral-400 transition-colors"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#B6A18A] shrink-0 mt-0.5" />
                                <span>{benefit}</span>
                              </div>
                            ))}
                        </div>
                      </div>

                      {/* CTAs */}
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#171717] text-white rounded-full text-xs font-medium tracking-wide shadow-xs hover:bg-neutral-800 hover:shadow-md transition-all active:scale-98"
                        >
                          <span>Découvrir le produit</span>
                          <ExternalLink className="w-3.5 h-3.5 text-neutral-300" />
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            setSelectedPreview({ name: product.name, url: product.url })
                          }
                          className="inline-flex items-center gap-2 px-5 py-3.5 bg-transparent text-[#171717] border border-[#EAEAEA] rounded-full text-xs font-medium tracking-wide hover:bg-[#F7F7F7] hover:border-neutral-400 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#777777]" />
                          <span>Aperçu interactif (iframe)</span>
                        </button>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* On-Demand Iframe Interactive Preview Modal */}
      {selectedPreview && (
        <IframePreviewModal
          isOpen={Boolean(selectedPreview)}
          onClose={() => setSelectedPreview(null)}
          productName={selectedPreview.name}
          productUrl={selectedPreview.url}
        />
      )}
    </section>
  );
};
