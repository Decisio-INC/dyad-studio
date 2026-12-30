import React from 'react';

export const Methodology: React.FC = () => {
  const pillars = [
    {
      step: '01',
      title: 'COMPRENDRE',
      subtitle: 'Exploration & Validation Académique',
      description:
        'Étudier les mécanismes du comportement humain sous l’angle des sciences cognitives, de la sociologie, de l’anthropologie et de l’histoire culturelle. Isoler les consensus empiriques des spéculations.',
      details: [
        'Synthèse de littérature scientifique internationale',
        'Discrimination des niveaux de preuve épistémique',
        'Identification des invariants et mutations relationnelles'
      ]
    },
    {
      step: '02',
      title: 'TRADUIRE',
      subtitle: 'Modélisation & Architecture UX',
      description:
        'Convertir des théories complexes et des modèles comportementaux en architectures d’information limpides, intuitives et immédiatement utilisables par l’utilisateur final.',
      details: [
        'Transposition d’échelles cliniques en parcours d’auto-évaluation',
        'Design émotionnel respectueux et non-manipulateur',
        'Formulation de diagnostics et rétroactions actionnables'
      ]
    },
    {
      step: '03',
      title: 'CONSTRUIRE',
      subtitle: 'Ingénierie Logicielle & Venture Building',
      description:
        'Développer des applications web et mobiles pérennes, des infrastructures sécurisées et des modèles économiques durables pour garantir l’indépendance de chaque produit.',
      details: [
        'Technologies modernes haute performance (Next.js, Supabase)',
        'Chiffrement et protection absolue de la vie privée',
        'Scalabilité internationale et viabilité économique pérenne'
      ]
    }
  ];

  return (
    <section id="methodologie" className="py-24 sm:py-32 bg-white border-t border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] text-[#B6A18A] uppercase">02 / NOTRE MÉTHODOLOGIE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em] text-[#171717] leading-tight">
            De la science à l’usage.
          </h2>
          <p className="text-base sm:text-lg text-[#777777] font-normal mt-4 leading-relaxed">
            Notre cycle de création transforme la théorie académique fondamentale en valeur technologique concrète.
          </p>
        </div>

        {/* Three Editorial Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.step}
              className="group relative p-8 sm:p-10 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl flex flex-col justify-between transition-all duration-300 hover:border-neutral-900/30 hover:bg-neutral-50"
            >
              <div>
                <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-[#EAEAEA]">
                  <span className="text-xs font-mono tracking-widest text-[#B6A18A] font-semibold">
                    PILIER {pillar.step}
                  </span>
                  <span className="text-2xl font-light font-mono text-neutral-300 group-hover:text-neutral-900 transition-colors">
                    {pillar.step}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#171717] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs font-mono tracking-wide uppercase text-[#777777] mb-6">
                  {pillar.subtitle}
                </p>

                <p className="text-sm text-neutral-600 leading-relaxed mb-8">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-6 border-t border-[#EAEAEA]/80 space-y-2.5">
                <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block mb-2">
                  LIVRABLES CLÉS
                </span>
                {pillar.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#171717] mt-1.5 shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
