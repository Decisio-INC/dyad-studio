'use client';

import React, { useState } from 'react';
import { JournalArticle } from '@/types/database';
import { JOURNAL_ARTICLES } from '@/lib/journal';
import { Clock, ArrowUpRight, BookOpen, X } from 'lucide-react';

export const Journal: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<string>('Tous');
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  const topics = [
    'Tous',
    'Psychologie',
    'Relations',
    'Sexualité',
    'Sociologie',
    'Anthropologie',
    'Technologie'
  ];

  const filteredArticles = selectedTopic === 'Tous'
    ? JOURNAL_ARTICLES
    : JOURNAL_ARTICLES.filter((a) => a.topic === selectedTopic);

  return (
    <section id="journal" className="py-24 sm:py-32 bg-white border-t border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] text-[#B6A18A] uppercase">06 / JOURNAL DU STUDIO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em] text-[#171717] leading-tight">
            Perspectives & Analyses Fondamentales.
          </h2>
          <p className="text-base sm:text-lg text-[#777777] font-normal mt-4 leading-relaxed">
            Notes de recherche, décryptages épistémologiques et synthèse des travaux académiques structurant nos logiciels.
          </p>
        </div>

        {/* Topic Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all shrink-0 cursor-pointer ${
                selectedTopic === topic
                  ? 'bg-[#171717] text-white shadow-xs'
                  : 'bg-[#F7F7F7] text-neutral-600 hover:text-neutral-950 hover:bg-neutral-200/60'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group cursor-pointer p-8 sm:p-10 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl flex flex-col justify-between transition-all duration-300 hover:border-neutral-900/30 hover:bg-neutral-50 hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#777777] mb-6 pb-4 border-b border-[#EAEAEA]">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B6A18A]" />
                    <span className="uppercase tracking-wider font-semibold text-neutral-900">{article.topic}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-neutral-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.reading_time_minutes} min de lecture</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-light tracking-tight text-[#171717] group-hover:text-neutral-900 transition-colors mb-3 leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm font-mono text-neutral-500 mb-4 line-clamp-2">
                  {article.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-8 mt-6 border-t border-[#EAEAEA] flex items-center justify-between text-xs font-medium text-neutral-900">
                <span className="text-neutral-500 font-mono text-[11px]">{article.published_at}</span>
                <span className="inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                  <span>Lire l’analyse</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B6A18A]" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Article Detail Drawer / Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div 
            className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-neutral-100 bg-white sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono tracking-widest text-[#B6A18A] uppercase font-bold">
                  {activeArticle.topic}
                </span>
                <span className="text-neutral-300">•</span>
                <span className="text-xs font-mono text-neutral-500">
                  {activeArticle.reading_time_minutes} min de lecture
                </span>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-2 text-neutral-400 hover:text-neutral-900 rounded-full hover:bg-neutral-100 transition-colors"
                aria-label="Fermer la lecture"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8 sm:p-12 overflow-y-auto space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-[#171717] leading-tight mb-4">
                  {activeArticle.title}
                </h2>
                <p className="text-sm sm:text-base font-editorial italic text-neutral-600 leading-relaxed">
                  {activeArticle.subtitle}
                </p>
                <div className="h-[1px] w-12 bg-[#171717] my-6" />
              </div>

              {/* Body Paragraphs */}
              <div className="space-y-5 text-sm sm:text-base text-neutral-700 leading-relaxed font-light">
                {activeArticle.content.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              {/* Academic Sources Footnotes */}
              {activeArticle.academic_sources && activeArticle.academic_sources.length > 0 && (
                <div className="mt-12 p-6 bg-[#F7F7F7] border border-[#EAEAEA] rounded-2xl space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-900 font-semibold">
                    <BookOpen className="w-4 h-4 text-[#B6A18A]" />
                    <span>RÉFÉRENCES ACADÉMIQUES VÉRIFIÉES</span>
                  </div>
                  <ul className="space-y-2 text-xs text-neutral-600 font-mono">
                    {activeArticle.academic_sources.map((source, sIdx) => (
                      <li key={sIdx} className="pl-3 border-l border-[#B6A18A]">
                        {source}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-8 py-4 bg-[#FAFAFA] border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500 font-mono">
              <span>Auteur : {activeArticle.author}</span>
              <button
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 bg-neutral-950 text-white rounded-full font-medium hover:bg-neutral-800 transition-colors"
              >
                Fermer l’article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
