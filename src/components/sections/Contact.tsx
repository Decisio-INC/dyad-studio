'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    topic: 'Collaboration scientifique',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          organization: '',
          topic: 'Collaboration scientifique',
          message: '',
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-28 sm:py-36 bg-white border-t border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left: Contact Statement */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-mono tracking-[0.2em] text-[#B6A18A] uppercase">07 / CONTACT</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em] text-[#171717] leading-tight">
                Construisons une meilleure compréhension des relations humaines.
              </h2>
            </div>

            <p className="text-base text-[#777777] font-normal leading-relaxed">
              Nous sommes ouverts aux collaborations scientifiques, aux partenariats technologiques
              et aux opportunités entrepreneuriales.
            </p>

            <div className="space-y-4 pt-6 border-t border-[#EAEAEA]">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#777777] block">
                  CORRESPONDANCE GÉNÉRALE
                </span>
                <a
                  href="mailto:contact@dyad.studio"
                  className="text-sm font-medium text-neutral-900 hover:text-[#B6A18A] transition-colors"
                >
                  contact@dyad.studio
                </a>
              </div>

              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#777777] block">
                  CONSEIL SCIENTIFIQUE & RECHERCHE
                </span>
                <a
                  href="mailto:science@dyad.studio"
                  className="text-sm font-medium text-neutral-900 hover:text-[#B6A18A] transition-colors"
                >
                  science@dyad.studio
                </a>
              </div>

              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#777777] block">
                  SIÈGE DU STUDIO
                </span>
                <p className="text-sm text-neutral-800">
                  Paris, France • Rayonnement International
                </p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-[#F7F7F7] border border-[#EAEAEA] rounded-3xl p-8 sm:p-12">
            {status === 'success' ? (
              <div className="py-12 text-center space-y-4 animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-white border border-[#EAEAEA] flex items-center justify-center mx-auto text-[#B6A18A]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-medium tracking-tight text-neutral-900">
                  Message transmis avec succès
                </h3>
                <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Merci pour votre prise de contact. L’équipe éditoriale ou scientifique de DYAD
                  examinera votre message et vous répondra dans les meilleurs délais.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-4 px-6 py-2.5 bg-neutral-950 text-white rounded-full text-xs font-medium hover:bg-neutral-800 transition-colors"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-700 block">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Dr. Camille Laurent"
                      className="w-full px-4 py-3 bg-white border border-[#EAEAEA] rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-hidden transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-700 block">
                      Adresse email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="camille@institution.org"
                      className="w-full px-4 py-3 bg-white border border-[#EAEAEA] rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-hidden transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Organization */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-700 block">
                      Organisation / Rôle
                    </label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="Université, Studio ou Indépendant"
                      className="w-full px-4 py-3 bg-white border border-[#EAEAEA] rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-hidden transition-colors"
                    />
                  </div>

                  {/* Topic */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-700 block">
                      Objet de l’échange *
                    </label>
                    <select
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#EAEAEA] rounded-xl text-sm text-neutral-900 focus:border-neutral-900 focus:outline-hidden transition-colors"
                    >
                      <option value="Collaboration scientifique">Collaboration scientifique</option>
                      <option value="Partenariat technologique">Partenariat technologique</option>
                      <option value="Opportunité entrepreneuriale">Opportunité entrepreneuriale</option>
                      <option value="Presse & Médias">Presse & Médias</option>
                      <option value="Autre demande">Autre demande</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-neutral-700 block">
                    Votre message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Présentez brièvement la nature de votre démarche, vos travaux ou votre proposition..."
                    className="w-full px-4 py-3 bg-white border border-[#EAEAEA] rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-hidden transition-colors resize-y"
                  />
                </div>

                {/* Submit CTA */}
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] text-neutral-400">
                    * Informations strictement confidentielles.
                  </span>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#171717] text-white rounded-full text-xs font-medium tracking-wide shadow-xs hover:bg-neutral-800 transition-all disabled:opacity-50 active:scale-98"
                  >
                    <span>{status === 'loading' ? 'Transmission...' : 'Nous contacter'}</span>
                    <Send className="w-3.5 h-3.5 text-neutral-300" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
