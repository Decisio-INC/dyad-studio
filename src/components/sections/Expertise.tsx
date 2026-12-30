import React from 'react';

export const Expertise: React.FC = () => {
  const disciplines = [
    {
      name: 'Psychologie Cognitive & Clinique',
      epistemicStatus: 'Consensus & Preuves Empiriques',
      statusColor: 'text-neutral-900 bg-neutral-100',
      description:
        'Étude des schémas d’attachement, des biais cognitifs dans l’interprétation d’autrui et de la régulation émotionnelle au sein des interactions proches.',
      focus: 'Théorie de l’attachement (Bowlby), thérapies comportementales et schémas relationnels.'
    },
    {
      name: 'Neurosciences Affectives',
      epistemicStatus: 'Données Biologiques & Imagerie',
      statusColor: 'text-neutral-900 bg-neutral-100',
      description:
        'Cartographie des circuits neurochimiques (ocytocine, dopamine, sérotonine) impliqués dans la récompense, le lien d’attachement et la désescalade du stress.',
      focus: 'Circuits dopaminergiques de l’attirance et neurobiologie du lien pérenne.'
    },
    {
      name: 'Sociologie des Relations',
      epistemicStatus: 'Données Structurelles & Débats',
      statusColor: 'text-[#B6A18A] bg-[#B6A18A]/10',
      description:
        'Analyse des mutations contemporaines de la conjugalité, de l’impact des plateformes numériques sur le sentiment et des asymétries de genre.',
      focus: 'Capitalisme affectif, individualisme contemporain et paradoxe du choix relationnel.'
    },
    {
      name: 'Anthropologie & Éthologie Humaine',
      epistemicStatus: 'Perspectives Évolutives & Invariants',
      statusColor: 'text-neutral-700 bg-neutral-100',
      description:
        'Étude comparative des systèmes d’accouplement, des rituels de séduction à travers les cultures et des invariants évolutifs de l’espèce humaine.',
      focus: 'Stratégies reproductives humaines, investissement parental et rituels d’alliance.'
    },
    {
      name: 'Sexologie & Médecine Sexuelle',
      epistemicStatus: 'Consensus Clinique & Physiologique',
      statusColor: 'text-neutral-900 bg-neutral-100',
      description:
        'Approche physiologique et relationnelle de la réponse sexuelle humaine, des divergences de désir et de l’épanouissement intime.',
      focus: 'Modèle double contrôle de Bancroft, modèle circulaire de Basson et intimité sexuelle.'
    },
    {
      name: 'Sciences Comportementales & Nudge',
      epistemicStatus: 'Expérimentations Contrôlées',
      statusColor: 'text-neutral-900 bg-neutral-100',
      description:
        'Compréhension des architectures de choix facilitant la bienveillance, la communication transparente et l’adoption d’habitudes positives.',
      focus: 'Réciprocité, engagement progressif et réduction des frictions de communication.'
    },
    {
      name: 'Psychiatrie & Systémique Familiale',
      epistemicStatus: 'Cadre Thérapeutique & Diagnostic',
      statusColor: 'text-neutral-900 bg-neutral-100',
      description:
        'Compréhension des dynamiques intergénérationnelles, de l’homéostasie des systèmes relationnels et des pathologies du lien.',
      focus: 'Thérapie systémique, double contrainte et triangulation relationnelle.'
    },
    {
      name: 'Histoire & Philosophie de l’Intimité',
      epistemicStatus: 'Perspectives Culturelles & Herméneutique',
      statusColor: 'text-[#B6A18A] bg-[#B6A18A]/10',
      description:
        'Généalogie des idéaux romantiques, contextualisation de la notion moderne de couple et dialectique de l’altérité.',
      focus: 'De l’amour courtois au mariage d’amour moderne, éthique de la réciprocité.'
    }
  ];

  return (
    <section id="expertises" className="py-24 sm:py-32 bg-white border-t border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] text-[#B6A18A] uppercase">03 / NOS EXPERTISES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em] text-[#171717] leading-tight">
            Une approche multidisciplinaire de l’humain.
          </h2>
          <p className="text-base sm:text-lg text-[#777777] font-normal mt-4 leading-relaxed">
            Pour comprendre la complexité des liens affectifs et sociaux, aucune discipline isolée ne suffit.
            DYAD croise les sciences exactes, biomédicales et humaines tout en explicitant la nature épistémique de chaque savoir.
          </p>
        </div>

        {/* Disciplines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {disciplines.map((item, idx) => (
            <div
              key={idx}
              className="p-7 bg-[#F7F7F7] border border-[#EAEAEA] rounded-2xl flex flex-col justify-between transition-all duration-300 hover:border-neutral-900/30 hover:bg-neutral-50"
            >
              <div>
                <div className="mb-4">
                  <span className={`inline-block text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-md ${item.statusColor}`}>
                    {item.epistemicStatus}
                  </span>
                </div>

                <h3 className="text-base font-medium tracking-tight text-[#171717] mb-3">
                  {item.name}
                </h3>

                <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EAEAEA]">
                <span className="text-[10px] font-mono tracking-widest text-[#777777] uppercase block mb-1">
                  Champs d’application
                </span>
                <p className="text-[11px] text-neutral-700 font-normal italic">
                  {item.focus}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Epistemic Rigor Notice */}
        <div className="mt-12 p-6 rounded-2xl bg-[#FFFFFF] border border-[#EAEAEA] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#777777]">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#B6A18A]" />
            <span className="text-neutral-900 font-medium">Distinction épistémologique stricte :</span>
            <span>
              Preuves empiriques répliquées ≠ Hypothèses de travail ≠ Débats académiques ouverts.
            </span>
          </div>
          <a href="#engagement" className="text-neutral-900 hover:underline shrink-0 font-medium">
            Consulter notre charte scientifique →
          </a>
        </div>

      </div>
    </section>
  );
};
