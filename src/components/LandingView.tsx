/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Mountain, Brush, Play, Compass, ArrowRight, Star, Heart } from 'lucide-react';
import { SERVICES, ARTISTS } from '../data';
import { Artist, Service } from '../types';

interface LandingViewProps {
  onNavigate: (view: string) => void;
}

export default function LandingView({ onNavigate }: LandingViewProps) {
  
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-8 h-8 text-secondary" />;
      case 'Mountain':
        return <Mountain className="w-8 h-8 text-tertiary" />;
      case 'Brush':
        return <Brush className="w-8 h-8 text-primary" />;
      default:
        return <Sparkles className="w-8 h-8 text-primary" />;
    }
  };

  return (
    <div className="w-full relative overflow-hidden" id="landing-view">
      
      <div className="absolute top-1/4 left-10 text-on-surface-variant/5 w-32 h-32 hidden lg:block bg-[radial-gradient(circle,currentColor_1px,transparent_1.5px)] bg-[size:12px_12px] opacity-20" />

      {/* Hero Section - FULL WIDTH */}
      <section className="relative overflow-hidden py-14 md:py-20 rounded-3xl bg-surface-container-lowest border border-outline-variant/15 shadow-2xl w-full" id="landing-hero">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 opacity-40 dark:opacity-50 transition-all duration-700 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://i.pinimg.com/736x/7e/ca/dd/7ecadd054234d4c2a81acb2892db876b.jpg')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/95 to-surface-container-lowest/30 z-0 pointer-events-none" />

        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-container/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-tertiary-container/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full">
            
            <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start animate-fade-in gap-5">
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block bg-secondary-container/20 text-secondary border border-secondary/30 px-4 py-1.5 rounded-full text-xs font-bold"
              >
                ⭐ PREMIER ANIMATION HOUSE
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-on-surface leading-tight tracking-tight"
              >
                Donde tus <span className="text-primary-container drop-shadow-sm">historias</span>{' '}
                <span className="text-secondary drop-shadow-sm">cobran vida</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-base md:text-lg text-on-surface-variant leading-relaxed font-medium max-w-2xl"
              >
                Convertimos guiones en mundos vibrantes. Desde el diseño conceptual hasta la animación final, Scribbler es el hogar de la creatividad sin límites y la pasión artística.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full sm:w-auto mt-2"
              >
                <button 
                  onClick={() => onNavigate('fan-club')}
                  className="px-8 h-12 md:h-14 bg-primary-container text-on-primary-container rounded-2xl font-bold text-base md:text-lg shadow-lg hover:shadow-primary-container/20 hover:-translate-y-1 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                >
                  Explorar Catálogo
                  <ArrowRight className="w-5 h-5" />
                </button>
                
                <button 
                  onClick={() => onNavigate('profile')}
                  className="px-8 h-12 md:h-14 bg-surface-container-high text-on-surface rounded-2xl font-bold text-base md:text-lg border border-outline-variant/30 hover:bg-surface-variant hover:-translate-y-1 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5 text-secondary" fill="currentColor" />
                  Nuestro Reel
                </button>
              </motion.div>
            </div>

            <div className="lg:col-span-5 w-full flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="relative aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] w-full max-w-[400px] rounded-3xl overflow-hidden border-2 border-outline-variant/30 shadow-2xl group flex justify-center items-center bg-surface-container-high"
              >
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  alt="Scribbler masterpiece space" 
                  src="https://i.pinimg.com/736x/2c/75/5e/2c755eef65af9da8949d9ce94db7cfce.jpg"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/70 to-transparent p-5 flex flex-col justify-end pt-12">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Concept Art: Mesa Central</span>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Nuestros Servicios Section - FULL WIDTH */}
      <section className="py-8 w-full" id="services-section">
        <div className="w-full px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface mb-2">
              Nuestros Servicios
            </h2>
            <div className="h-1.5 w-24 bg-primary-container rounded-full" />
            <p className="text-sm md:text-base text-on-surface-variant mt-3 max-w-md">
              Soluciones visuales de alto impacto diseñadas con el corazón.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((service: Service, idx: number) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                key={service.id}
                className="bg-surface-container-low border border-outline-variant/20 p-8 rounded-2xl hover:border-primary-container/30 transition-all duration-300 relative group flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(service.iconName)}
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-on-surface mb-3">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mb-4 flex-grow">
                  {service.description}
                </p>
                <div className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                  Saber más <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conoce a los Artistas Section - FULL WIDTH */}
      <section className="py-8 w-full" id="artists-section">
        <div className="w-full px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface mb-2">
              Conoce a los Artistas
            </h2>
            <div className="h-1.5 w-24 bg-secondary-container rounded-full" />
            <p className="text-sm md:text-base text-on-surface-variant mt-3 max-w-lg">
              El talentoso equipo creativo detrás de nuestras galardonadas animaciones.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {ARTISTS.map((artist: Artist, idx: number) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                key={artist.id}
                className="bg-surface-container p-4 rounded-3xl flex flex-col items-center text-center border border-outline-variant/10 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-outline-variant group-hover:border-primary-container transition-all shadow-md mb-4 flex shrink-0">
                  <img 
                    src={artist.imageUrl} 
                    alt={artist.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
                  />
                </div>
                <p className="text-secondary font-bold text-[10px] sm:text-xs tracking-widest uppercase mb-1">
                  {artist.role}
                </p>
                <h4 className="font-display text-base md:text-lg text-on-surface font-extrabold group-hover:text-primary transition-colors">
                  {artist.name}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Fan Club - FULL WIDTH */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-container/20 via-surface-container/60 to-tertiary-container/20 border border-outline-variant/30 w-full mt-4">
        <div className="w-full px-6 sm:px-10 lg:px-16 py-8 md:py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <div className="inline-flex items-center gap-1.5 bg-tertiary-container/20 text-tertiary px-3.5 py-1 rounded-full text-xs font-bold mb-4">
              <Star className="w-3.5 h-3.5 fill-current" />
              Beneficios Exclusivos
            </div>
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-on-surface mb-3">
              Únete al Club de Fans Pro
            </h2>
            <div className="space-y-2 text-sm md:text-base text-on-surface-variant max-w-xl">
              <p className="flex items-start gap-2">
                <span className="text-primary mt-1">✦</span>
                Entra en el santuario creativo de Scribbler.
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary mt-1">✦</span>
                Obtén acceso a contenido confidencial, influye activamente.
              </p>
            </div>
          </div>
          <div className="w-full md:w-auto">
            <button 
              onClick={() => onNavigate('fan-club')}
              className="w-full md:w-auto px-8 h-12 bg-primary-container text-on-primary-container rounded-2xl font-bold text-sm md:text-base hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 active:scale-95 whitespace-nowrap cursor-pointer shadow-md flex items-center justify-center gap-2"
            >
              Unirme al Club de Fans
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER - FULL WIDTH */}
      <footer className="w-full mt-8 bg-surface-container-lowest border-t border-outline-variant/20 py-8 md:py-12">
        <div className="w-full px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Columna 1 - Logo y descripción */}
            <div className="md:col-span-1">
              <h3 className="font-display text-2xl font-bold text-primary mb-3">Scribbler</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Donde las historias cobran vida a través de la animación y el arte.
              </p>
            </div>

            {/* Columna 2 - Enlaces rápidos */}
            <div>
              <h4 className="font-bold text-sm text-on-surface mb-3">Navegación</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => onNavigate('home')} className="text-sm text-on-surface-variant hover:text-primary transition-colors">
                    Inicio
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('fan-club')} className="text-sm text-on-surface-variant hover:text-primary transition-colors">
                    Club de Fans
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('profile')} className="text-sm text-on-surface-variant hover:text-primary transition-colors">
                    Mi Perfil
                  </button>
                </li>
              </ul>
            </div>

            {/* Columna 3 - Servicios */}
            <div>
              <h4 className="font-bold text-sm text-on-surface mb-3">Servicios</h4>
              <ul className="space-y-2">
                <li className="text-sm text-on-surface-variant">Animación 2D/3D</li>
                <li className="text-sm text-on-surface-variant">Diseño Conceptual</li>
                <li className="text-sm text-on-surface-variant">Storyboard</li>
                <li className="text-sm text-on-surface-variant">Post-producción</li>
              </ul>
            </div>

            {/* Columna 4 - Contacto */}
            <div>
              <h4 className="font-bold text-sm text-on-surface mb-3">Contacto</h4>
              <ul className="space-y-2">
                <li className="text-sm text-on-surface-variant">📧 hola@scribbler.com</li>
                <li className="text-sm text-on-surface-variant">📱 +34 123 456 789</li>
                <li className="text-sm text-on-surface-variant">📍 Madrid, España</li>
              </ul>
              <div className="flex gap-3 mt-4">
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">📘</a>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">📸</a>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">🎬</a>
              </div>
            </div>
          </div>

          {/* Línea divisoria y copyright */}
          <div className="border-t border-outline-variant/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-on-surface-variant">
              © 2026 Scribbler Entertainment. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
                Términos de Servicio
              </a>
              <a href="#" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}