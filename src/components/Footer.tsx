/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Share2, PlayCircle, Globe, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full mt-16 border-t border-outline-variant/10 bg-surface-container-lowest py-12 px-6 md:px-12 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Top panel */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 border-b border-outline-variant/10 pb-8">
          
          {/* Brand details */}
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left max-w-sm">
            <span 
              className="text-headline-md font-extrabold text-primary-container tracking-tight text-2xl select-none cursor-pointer hover:text-primary transition-colors"
              onClick={() => onNavigate('landing')}
              id="footer-brand"
            >
              Scribbler
            </span>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Scribbler Hub es la suite líder de gestión creativa para estudios de animación premium. Creado con pasión para artistas del trazo dinámico.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <span className="text-xs font-black text-primary/80 uppercase tracking-widest">Plataforma</span>
            <div className="flex flex-row md:flex-col flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-xs font-semibold text-on-surface-variant/90">
              <button onClick={() => onNavigate('landing')} className="hover:text-primary transition-colors cursor-pointer">Inicio</button>
              <button onClick={() => onNavigate('fan-club')} className="hover:text-primary transition-colors cursor-pointer">Catálogo Club</button>
              <button onClick={() => onNavigate('profile')} className="hover:text-primary transition-colors cursor-pointer">Mi Perfil</button>
            </div>
          </div>

          {/* Social connections */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <span className="text-xs font-black text-secondary uppercase tracking-widest font-display">Comunidad</span>
            <div className="flex justify-center md:justify-start gap-3">
              <button 
                type="button"
                onClick={() => alert('¡Enlace de Compartir copiado al portapapeles!')} 
                className="w-10 h-10 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary transition-all flex items-center justify-center cursor-pointer shadow-sm active:scale-90"
                title="Compartir Scribbler"
              >
                <Share2 className="w-4 h-4" />
              </button>
              
              <button 
                type="button"
                onClick={() => onNavigate('profile')} 
                className="w-10 h-10 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface-variant hover:text-secondary hover:border-secondary transition-all flex items-center justify-center cursor-pointer shadow-sm active:scale-90"
                title="Ver Reel"
              >
                <PlayCircle className="w-4 h-4" />
              </button>

              <button 
                type="button"
                onClick={() => window.open('https://ai.studio/build')} 
                className="w-10 h-10 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface-variant hover:text-tertiary hover:border-tertiary transition-all flex items-center justify-center cursor-pointer shadow-sm active:scale-90"
                title="Visitar AI Studio"
              >
                <Globe className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-on-surface-variant/60 font-semibold mt-2 text-center md:text-left">
          <span>© 2026 Scribbler Entertainment. Todos los derechos reservados.</span>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Política de privacidad en desarrollo."); }} className="hover:text-primary transition-colors">Privacidad</a>
            <span className="text-outline-variant/30">•</span>
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Términos & condiciones en desarrollo."); }} className="hover:text-primary transition-colors">Términos</a>
            <span className="text-outline-variant/30">•</span>
            <span className="flex items-center gap-1">
              Creado con 
              <Heart className="w-3 h-3 text-rose-500 fill-current animate-pulse" /> 
              en AI Studio.
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
