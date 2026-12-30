import React from 'react';

export const Studio: React.FC = () => {
  return (
    <section id="studio" className="py-24 sm:py-32 bg-white border-t border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] text-[#B6A18A] uppercase">01 / LE STUDIO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em] text-[#171717] leading-tight">
            Les relations humaines méritent une approche plus intelligente.
          </h2>
        </div>

        {/* Studio Editorial Manifesto Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Main Problem Diagnosis */}
          <div className="lg:col-span-7 space-y-6 text-[#171717] text-lg sm:text-xl font-light leading-relaxed">
            <p className="font-normal text-neutral-900">
              Les relations humaines constituent la dimension la plus déterminante de l’existence,
              de la santé mentale et de l’épanouissement individuel. Pourtant, elles demeurent souvent
              les plus mal outillées.
            </p>
            <p className="text-[#777777] text-base sm:text-lg">
              Chaque jour, des millions d’individus cherchent des réponses fiables sur l’attraction,
              la sexualité, l’intimité, la communication interpersonnelle, les comportements sociaux
              et la dynamique de couple.
            </p>
            <p className="text-[#777777] text-base sm:text-lg">
              Le paysage informationnel actuel est dramatiquement fragmenté : d’un côté, une recherche
              universitaire rigoureuse mais cloîtrée dans des revues hermétiques ; de l’autre, un flux
              continu de psychologie de comptoir, d’injonctions idéologiques et de recettes miracles
              non vérifiées propagées sur les réseaux sociaux.
            </p>
            <div className="pt-4 p-6 bg-[#F7F7F7] border-l-2 border-[#B6A18A] rounded-r-2xl">
              <p className="font-editorial text-lg italic text-[#171717]">
                « DYAD comble le fossé entre la rigueur de la recherche scientifique et la conception
                d’applications numériques utiles, accessibles et pérennes. »
              </p>
            </div>
          </div>

          {/* Studio Principles & Positioning Card */}
          <div className="lg:col-span-5 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl p-8 space-y-8">
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#777777] block mb-2">
                NOTRE NATURE JURIDIQUE & STRATÉGIQUE
              </span>
              <h3 className="text-xl font-medium tracking-tight text-[#171717]">
                Un Venture Studio Indépendant
              </h3>
              <p className="text-xs text-[#777777] mt-2 leading-relaxed">
                DYAD n’est ni une application de rencontre, ni un cabinet de coaching, ni une structure
                de séduction simpliste. Nous finançons, concevons et opérons un portefeuille d’actifs
                logiciels autonomes.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#EAEAEA]">
              <div className="flex items-start gap-3">
                <span className="text-xs font-mono text-[#B6A18A] font-bold">01.</span>
                <div>
                  <h4 className="text-sm font-medium text-[#171717]">Fondement académique</h4>
                  <p className="text-xs text-[#777777] mt-0.5">Validation empirique préalable à tout développement technique.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-xs font-mono text-[#B6A18A] font-bold">02.</span>
                <div>
                  <h4 className="text-sm font-medium text-[#171717]">Excellence produit</h4>
                  <p className="text-xs text-[#777777] mt-0.5">Expériences logicielles minimalistes, sécurisées et intuitives.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-xs font-mono text-[#B6A18A] font-bold">03.</span>
                <div>
                  <h4 className="text-sm font-medium text-[#171717]">Éthique des données</h4>
                  <p className="text-xs text-[#777777] mt-0.5">Souveraineté des utilisateurs et refus absolu de monétiser la vulnérabilité affective.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EAEAEA] flex items-center justify-between text-[11px] font-mono text-[#777777]">
              <span>POSITIONNEMENT</span>
              <span className="text-[#171717] font-medium">RELATIONSHIP INTELLIGENCE</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
