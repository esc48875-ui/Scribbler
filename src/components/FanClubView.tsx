/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Sparkles, Award, Star, ShieldCheck, Heart, Users, Calendar, Crown, ShieldAlert } from 'lucide-react';
import { UserProfile } from '../types';

interface FanClubProps {
  user: UserProfile | null;
  onUpgradeUser: (newTier: 'Básico' | 'Socio Premium') => void;
  onNavigate: (view: string) => void;
}

export default function FanClubView({ user, onUpgradeUser, onNavigate }: FanClubProps) {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const benefits = [
    { label: 'Acceso anticipado', icon: Star, color: 'text-secondary bg-secondary/15' },
    { label: 'Bocetos exclusivos', icon: Crown, color: 'text-primary-container bg-primary-container/15' },
    { label: 'Sorteos mensuales', icon: Award, color: 'text-tertiary-container bg-tertiary-container/15' },
    { label: 'Comunidad VIP', icon: Users, color: 'text-primary bg-primary/15' },
  ];

  const handleSubscribe = (tier: 'Básico' | 'Socio Premium') => {
    if (!user) {
      setSuccessMsg("Inicia sesión para poder unirte al Club de Fans.");
      setTimeout(() => {
        onNavigate('auth');
      }, 1500);
      return;
    }

    onUpgradeUser(tier);
    setSuccessMsg(`¡Suscripción exitosa al Plan ${tier}! Tu perfil ha sido actualizado.`);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 4000);
  };

  const badges = [
    { title: '⚡ OG FAN', color: 'bg-secondary-container text-on-secondary-container' },
    { title: '🎨 SKETCH MASTER', color: 'bg-tertiary-container text-on-tertiary-container' },
    { title: '🏆 PRO MEMBER', color: 'bg-primary-container text-on-primary-container' },
    { title: '❤️ TOP SUPPORTER', color: 'bg-surface-variant text-on-surface' },
  ];

  return (
    <div className="w-full max-w-none relative overflow-hidden" id="fan-club-view">
      
      {/* Toast alert popup */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-surface-container border-2 border-primary-container p-4 rounded-2xl shadow-2xl flex items-center gap-3 w-[90%] max-w-md"
            id="subscription-success-toast"
          >
            <div className="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-primary-container" />
            </div>
            <div>
              <p className="font-bold text-body-md text-on-surface">¡Socio Confirmado!</p>
              <p className="text-xs text-on-surface-variant">{successMsg}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header - FULL WIDTH */}
      <section className="relative overflow-hidden py-12 md:py-16 bg-surface-container-lowest rounded-3xl border border-outline-variant/10 shadow-lg w-full">
        <div className="absolute inset-0 bg-[radial-gradient(#f97316_15%,transparent_20%)] bg-[size:10px_10px] opacity-10 pointer-events-none" />
        
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
          <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-12 w-full">
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-label-md mb-4 font-extrabold shadow-sm border border-outline-variant/30 uppercase tracking-widest">
                ⚡ EXCLUSIVE ACCESS
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-on-surface mb-6 font-extrabold leading-none">
                Únete al Club de <span className="text-primary-container">Fans Pro</span>
              </h1>
              <p className="text-base md:text-lg text-on-surface-variant max-w-xl mb-8 leading-relaxed">
                Entra en el santuario creativo de Scribbler. Obtén acceso a contenido confidencial, influye activamente en nuestras próximas producciones y forma parte de una comunidad VIP de élite.
              </p>
              <button 
                onClick={() => handleSubscribe('Socio Premium')}
                className="px-8 h-12 bg-primary-container text-on-primary-container rounded-2xl font-bold text-base md:text-lg shadow-lg hover:-translate-y-1 transition-all duration-200 active:scale-95 cursor-pointer"
                id="subscribe-hero-cta"
              >
                Suscribirse Ahora
              </button>
            </div>
            
            <div className="flex-1 w-full max-w-md">
              <div className="relative aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden border-2 border-outline-variant/30 shadow-2xl group flex justify-center items-center bg-surface-container-high">
                <img 
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" 
                  alt="Creative workflow" 
                  src="https://i.pinimg.com/736x/2c/75/5e/2c755eef65af9da8949d9ce94db7cfce.jpg"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/75 to-transparent flex items-end p-6 pt-12">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse" />
                    <span className="text-sm font-bold text-white uppercase tracking-wider">Mesa de animación central</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid High-Impact Segment: Beneficios de Elite - FULL WIDTH */}
      <section className="w-full py-4 mt-6" id="elite-benefits">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16">
          <div className="bg-gradient-to-r from-primary-container/20 to-secondary-container/20 rounded-3xl p-6 md:p-10 shadow-xl border border-outline-variant/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-10">
            <div className="absolute inset-0 bg-surface/20 pointer-events-none" />
            
            <div className="relative z-10 flex-1 w-full">
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface mb-6">
                Beneficios de Élite
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((b, idx) => {
                  const Icon = b.icon;
                  return (
                    <div key={idx} className="flex items-center gap-3 bg-[rgba(255,255,255,0.06)] dark:bg-[rgba(16,8,5,0.4)] backdrop-blur-md p-4 rounded-2xl border border-outline-variant/20 hover:scale-103 transition-all duration-200">
                      <div className={`p-2 rounded-xl shrink-0 ${b.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-on-surface text-sm md:text-base">
                        {b.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Offer Ticket Block */}
            <div className="relative z-10 shrink-0">
              <motion.div 
                whileHover={{ rotate: 0 }}
                initial={{ rotate: 3 }}
                className="bg-surface p-4 rounded-3xl border-2 border-outline-variant shadow-2xl flex flex-col"
              >
                <div className="flex items-center gap-1.5 px-2 pb-3 mb-2 border-b border-outline-variant/20">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
                  <span className="w-2.5 h-2.5 rounded-full bg-tertiary-container" />
                </div>
                <div className="bg-surface-container-high p-4 rounded-2xl text-center">
                  <p className="text-xs text-primary font-extrabold uppercase tracking-widest mb-1">
                    OFFER LIMITADA
                  </p>
                  <p className="font-display text-5xl md:text-6xl font-black text-on-surface select-none">
                    -50%
                  </p>
                  <p className="text-xs text-on-surface-variant font-bold mt-1">
                    Primer Mes de Premium
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Selection Cards - FULL WIDTH */}
      <section className="w-full py-6 mt-4" id="tier-selection">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface mb-2">
              Elige tu Nivel de Fan
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant">
              Sin compromisos. Cancela o cambia de nivel cuando decidas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
            
            {/* Flat Level 1: Básico */}
            <div className="bg-surface-container-low p-8 rounded-3xl flex flex-col border border-outline-variant/20 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative">
              <div className="mb-6">
                <span className="inline-flex p-3 rounded-2xl bg-surface-container-high text-primary-container mb-3">
                  <Crown className="w-8 h-8 text-on-surface-variant" />
                </span>
                <h3 className="font-display text-2xl font-bold text-on-surface">Básico</h3>
                <p className="text-sm md:text-base text-on-surface-variant mb-4 font-medium">Ideal para observadores entusiastas.</p>
                <p className="font-display text-4xl md:text-5xl font-extrabold text-on-surface">Gratis</p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-2 text-on-surface">
                  <CheckCircle2 className="w-5 h-5 text-primary-container shrink-0" />
                  <span className="text-sm md:text-base font-medium">Acceso a blog público</span>
                </li>
                <li className="flex items-center gap-2 text-on-surface">
                  <CheckCircle2 className="w-5 h-5 text-primary-container shrink-0" />
                  <span className="text-sm md:text-base font-medium">Newsletter semanal</span>
                </li>
                <li className="flex items-center gap-2 text-on-surface-variant/40 line-through">
                  <XCircle className="w-5 h-5 opacity-40 shrink-0" />
                  <span className="text-sm md:text-base font-medium">Bocetos descargables</span>
                </li>
              </ul>

              <button 
                onClick={() => handleSubscribe('Básico')}
                className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
                  user?.tier === 'Básico'
                    ? 'bg-outline-variant/20 text-on-surface-variant/80 border border-outline-variant/40 cursor-default'
                    : 'border-2 border-outline-variant/60 text-on-surface hover:bg-surface-variant cursor-pointer active:scale-95'
                }`}
                disabled={user?.tier === 'Básico'}
                id="basic-tier-btn"
              >
                {user?.tier === 'Básico' ? 'Tu plan actual' : 'Empezar Gratis'}
              </button>
            </div>

            {/* Premium Tier */}
            <div className="bg-surface-container-highest p-8 rounded-3xl flex flex-col border-2 border-primary-container hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
              <div className="absolute -top-1 right-8 bg-primary-container text-on-primary-container px-4 py-1.5 rounded-b-xl font-bold text-xs tracking-wider uppercase">
                MÁS POPULAR
              </div>

              <div className="mb-6">
                <span className="inline-flex p-3 rounded-2xl bg-primary-container text-on-primary-container mb-3 shadow-md">
                  <Sparkles className="w-8 h-8 text-on-primary-container" />
                </span>
                <h3 className="font-display text-2xl font-bold text-on-surface">Premium</h3>
                <p className="text-sm md:text-base text-on-surface-variant mb-4 font-medium">Soporte total con recompensas épicas.</p>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-4xl md:text-5xl font-extrabold text-on-surface">$9.99</span>
                  <span className="text-sm md:text-base text-on-surface-variant">/mes</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-2 text-on-surface">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-sm md:text-base font-bold">Acceso anticipado total</span>
                </li>
                <li className="flex items-center gap-2 text-on-surface">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-sm md:text-base font-bold">Bocetos exclusivos HD</span>
                </li>
                <li className="flex items-center gap-2 text-on-surface">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-sm md:text-base font-bold">Sorteos mensuales VIP</span>
                </li>
                <li className="flex items-center gap-2 text-on-surface">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-sm md:text-base font-bold">Insignia Pro en comentarios</span>
                </li>
              </ul>

              <button 
                onClick={() => handleSubscribe('Socio Premium')}
                className={`w-full py-4 rounded-2xl font-extrabold text-sm md:text-base transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 ${
                  user?.tier === 'Socio Premium'
                    ? 'bg-outline-variant/20 text-on-surface-variant/80 cursor-default border border-outline-variant/30'
                    : 'bg-primary-container text-on-primary-container hover:bg-primary-container/90 hover:shadow-primary-container/20'
                }`}
                disabled={user?.tier === 'Socio Premium'}
                id="premium-tier-btn"
              >
                {user?.tier === 'Socio Premium' ? 'Tu plan actual' : 'Suscribirse Ahora'}
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Badges Marquee Banner - FULL WIDTH */}
      <section className="w-full py-6 mt-4 bg-surface-container-low overflow-hidden rounded-3xl border border-outline-variant/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16">
          <div className="text-center mb-4">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-primary opacity-90">
              Colecciona tus insignias en comentarios
            </h3>
          </div>
        </div>
        
        <div className="relative flex overflow-x-hidden w-full select-none" id="marquee-section">
          <div className="animate-marquee flex gap-8 whitespace-nowrap py-2 shrink-0">
            {badges.concat(badges).map((badge, idx) => (
              <div 
                key={`badge-1-${idx}`} 
                className={`px-6 py-3 rounded-full font-extrabold flex items-center gap-2 text-body-md border border-outline-variant/20 shadow-md ${badge.color}`}
              >
                {badge.title}
              </div>
            ))}
          </div>

          <div className="animate-marquee flex gap-8 whitespace-nowrap py-2 shrink-0" aria-hidden="true">
            {badges.concat(badges).map((badge, idx) => (
              <div 
                key={`badge-2-${idx}`} 
                className={`px-6 py-3 rounded-full font-extrabold flex items-center gap-2 text-body-md border border-outline-variant/20 shadow-md ${badge.color}`}
              >
                {badge.title}
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>

    </div>
  );
}