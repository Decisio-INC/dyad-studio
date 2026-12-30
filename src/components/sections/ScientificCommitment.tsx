import React from 'react';
import { CheckCircle2, HelpCircle, AlertCircle, Compass, History, BookOpen } from 'lucide-react';

export const ScientificCommitment: React.FC = () => {
  const epistemicCategories = [
    {
      level: 'Niveau I',
      title: 'Consensus scientifique',
      icon: CheckCircle2,
      badge: 'Établi',
      badgeColor: 'text-neutral-900 bg-neutral-200/60',
      description:
        'Théories et données validées par des méta-analyses indépendantes, des études longitudinales robustes et répliquées internationalement.',
      example: 'Exemple : La théorie de l’attachement et ses corrélats neurobiologiques à l’âge adulte.'
    },
    {
      level: 'Niveau II',
      title: 'Résultats convergents',
      icon: Compass,
      badge: 'Très probable',
      badgeColor: 'text-neutral-900 bg-neutral-100',
      description:
        'Faisceaux d’indices convergents issus de méthodologies variées (neuro-imagerie, écologie comportementale) en cours de consolidation.',
      example: 'Exemple : L’influence différentielle des neuropeptides sur la fidélité et la territorialité affective.'
    },
    {
      level: 'Niveau III',
      title: 'Hypothèses de travail',
      icon: HelpCircle,
      badge: 'Exploratoire',
      badgeColor: 'text-[#B6A18A] bg-[#B6A18A]/10',
      description:
        'Cadres conceptuels innovants proposant des modèles explicatifs plausibles, soumis à vérification empirique continue.',
      example: 'Exemple : Les modèles algorithmiques prédictifs de rupture basés sur la linguistique computationnelle.'
    },
    {
      level: 'Niveau IV',
      title: 'Débats académiques ouverts',
      icon: AlertCircle,
      badge: 'Controversé',
      badgeColor: 'text-neutral-700 bg-neutral-100',
      description:
        'Questions théoriques où s’affrontent des écoles de pensée rivales sans qu’aucun consensus empirique ne prévale à ce jour.',
      example: 'Exemple : Le primat de la psychologie évolutionniste versus le constructivisme social dans le choix du partenaire.'
    },
    {
      level: 'Niveau V',
      title: 'Perspectives historiques & culturelles',
      icon: History,
      badge: 'Contextuel',
      badgeColor: 'text-neutral-600 bg-neutral-100',
      description:
        'Évolution des normes d’intimité, des structures familiales et des représentations amoureuses selon les époques et les géographies.',
      example: 'Exemple : L’invention occidentale récente du mariage d’amour et de l’idéal fusionnel au XIXe siècle.'
    },
    {
      level: 'Niveau VI',
      title: 'Croyances populaires & Idéologies',
      icon: BookOpen,
      badge: 'Réfuté / Non-scientifique',
      badgeColor: 'text-neutral-400 bg-neutral-100',
      description:
        'Idées reçues, mythes romantiques, injonctions pseudo-scientifiques et raccourcis non corroborés par l’épreuve des faits.',
      example: 'Exemple : Le mythe de l’âme sœur prédestinée ou les techniques de manipulation relationnelle ("pickup").'
    }
  ];

  return (
    <section id="engagement" className="py-24 sm:py-32 bg-white border-t border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] text-[#B6A18A] uppercase">05 / ENGAGEMENT ÉPISTÉMIQUE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em] text-[#171717] leading-tight">
            Une exigence scientifique, une application concrète.
          </h2>
          <p className="text-base sm:text-lg text-[#777777] font-normal mt-4 leading-relaxed">
            DYAD refuse l’amateurisme des discours séducteurs et les raccourcis faciles.
            Nous appliquons une grille de classification rigoureuse pour ne jamais confondre faits scientifiques, hypothèses et interprétations.
          </p>
        </div>

        {/* Epistemic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {epistemicCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="p-8 bg-[#F7F7F7] border border-[#EAEAEA] rounded-2xl flex flex-col justify-between transition-all duration-300 hover:border-neutral-900/30 hover:bg-neutral-50"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-[#B6A18A] font-semibold">{cat.level}</span>
                    <span className={`text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full ${cat.badgeColor}`}>
                      {cat.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 mb-3">
                    <Icon className="w-4 h-4 text-neutral-800" />
                    <h3 className="text-base font-medium tracking-tight text-[#171717]">
                      {cat.title}
                    </h3>
                  </div>

                  <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAEAEA] text-[11px] text-neutral-500 italic">
                  {cat.example}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
