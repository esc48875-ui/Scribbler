/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, Sparkles, Brush } from 'lucide-react';
import { UserProfile } from '../types';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=150&h=150&q=80'
];

interface AuthViewProps {
  onLoginSuccess: (user: UserProfile) => void;
}

export default function AuthView({ onLoginSuccess }: AuthViewProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupRole, setSignupRole] = useState<'fan' | 'artist'>('fan');
  const [signupPass, setSignupPass] = useState('');
  const [signupAvatar, setSignupAvatar] = useState(AVATAR_PRESETS[0]);

  const [notification, setNotification] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!loginEmail.trim() || !loginPass.trim()) {
      setNotification('Por favor rellena todos los campos para ingresar.');
      return;
    }

    const mockUser: UserProfile = {
      name: loginEmail.split('@')[0],
      role: 'artist',
      tier: 'Básico',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
      description: 'Artista apasionado que acaba de unirse a la plataforma creativa de Scribbler.',
      stats: {
        obrasSeguidas: 12,
        comentarios: 3,
        puntosFan: '150',
      }
    };

    setNotification('¡Inicio de sesión correcto!');
    setTimeout(() => {
      onLoginSuccess(mockUser);
    }, 1000);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !signupEmail.trim() || signupPass.length < 6) {
      setNotification('Rellena los campos correctamente. Contraseña mínimo 6 caracteres.');
      return;
    }

    const mockNewUser: UserProfile = {
      name: fullName,
      role: signupRole,
      tier: 'Básico',
      avatarUrl: signupAvatar,
      description: `Socio con rol de ${signupRole === 'artist' ? 'Artista' : 'Fan'} emocionado por explorar el canal de animación.`,
      stats: {
        obrasSeguidas: 0,
        comentarios: 0,
        puntosFan: '50',
      }
    };

    setNotification('¡Cuenta de Scribbler creada correctamente!');
    setTimeout(() => {
      onLoginSuccess(mockNewUser);
    }, 1500);
  };

  const handleSocialClick = (platform: string) => {
    const mockSocialUser: UserProfile = {
      name: `${platform} Artista`,
      role: 'fan',
      tier: 'Socio Premium',
      avatarUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=150&h=150&q=80',
      description: `Conexión directa vía ${platform}. Explorando historias interactivas.`,
      stats: {
        obrasSeguidas: 180,
        comentarios: 50,
        puntosFan: '2.5k',
      }
    };

    setNotification(`Conexión vía ${platform} exitosa.`);
    setTimeout(() => {
      onLoginSuccess(mockSocialUser);
    }, 1000);
  };

  return (
    // Eliminamos el contenedor con max-w-4xl y dejamos que ocupe todo el ancho
    <div className="w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-br from-[#1a1a1a] to-[#2d2d2d]">
      
      <div className="w-full max-w-5xl mx-auto z-10">
        
        {notification && (
          <div className="bg-primary/20 border border-primary/40 text-on-surface p-3.5 rounded-2xl mb-6 text-xs font-bold text-center animate-pulse shadow-md">
            {notification}
          </div>
        )}

        {/* Glass Card - ahora ocupa el 100% del ancho disponible */}
        <div className="bg-[rgba(41,29,22,0.85)] backdrop-blur-xl border border-[rgba(167,139,125,0.2)] rounded-[2.2rem] shadow-2xl p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col gap-8 relative overflow-hidden w-full">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-tertiary-container/10 rounded-full blur-3xl" />

          {/* Header */}
          <div className="text-center">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary mb-3 font-black">
              Bienvenido Artista
            </h1>
            <p className="text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-sm sm:text-base lg:text-lg">
              Únete a la comunidad de Scribbler Entertainment y empieza a crear.
            </p>
          </div>

          {/* Tabs - más anchos */}
          <div className="flex p-1 bg-surface-container-high rounded-full w-full max-w-2xl mx-auto border border-outline-variant/10">
            <button 
              type="button"
              onClick={() => { setActiveTab('login'); setNotification(null); }}
              className={`flex-1 py-3 sm:py-4 text-sm sm:text-base font-bold rounded-full transition-all duration-300 select-none ${
                activeTab === 'login'
                  ? 'bg-primary-container text-on-primary-container shadow-md font-extrabold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Iniciar Sesión
            </button>
            
            <button 
              type="button"
              onClick={() => { setActiveTab('signup'); setNotification(null); }}
              className={`flex-1 py-3 sm:py-4 text-sm sm:text-base font-bold rounded-full transition-all duration-300 select-none ${
                activeTab === 'signup'
                  ? 'bg-primary-container text-on-primary-container shadow-md font-extrabold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Crear Cuenta
            </button>
          </div>

          {/* Forms - ahora ocupan más ancho */}
          <div className="relative w-full">
            
            {activeTab === 'login' ? (
              <motion.form 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                onSubmit={handleLoginSubmit}
                className="flex flex-col gap-5 max-w-2xl mx-auto w-full"
              >
                <div className="flex flex-col gap-2">
                  <label className="text-sm sm:text-base font-bold text-on-surface-variant ml-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/60" />
                    <input 
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="bg-surface-container-low border border-outline-variant rounded-xl h-14 sm:h-16 pl-12 pr-5 w-full font-body-md text-base sm:text-lg text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none transition-all" 
                      placeholder="artista@scribbler.com" 
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm sm:text-base font-bold text-on-surface-variant ml-1">Contraseña</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/60" />
                    <input 
                      type="password"
                      required
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      className="bg-surface-container-low border border-outline-variant rounded-xl h-14 sm:h-16 pl-12 pr-5 w-full font-body-md text-base sm:text-lg text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none transition-all" 
                      placeholder="••••••••" 
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="bg-primary-container text-on-primary-container h-14 sm:h-16 rounded-full font-bold text-base sm:text-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all mt-2 cursor-pointer"
                >
                  Entrar
                </button>
              </motion.form>
            ) : (
              <motion.form 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                onSubmit={handleSignupSubmit}
                className="flex flex-col gap-5 max-w-2xl mx-auto w-full"
              >
                <div className="flex flex-col gap-2">
                  <label className="text-sm sm:text-base font-bold text-on-surface-variant ml-1">Nombre Completo</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/60" />
                    <input 
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="bg-surface-container-low border border-outline-variant rounded-xl h-14 sm:h-16 pl-12 pr-5 w-full font-body-md text-base sm:text-lg text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none transition-all" 
                      placeholder="John Doe" 
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm sm:text-base font-bold text-on-surface-variant ml-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/60" />
                    <input 
                      type="email"
                      required
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="bg-surface-container-low border border-outline-variant rounded-xl h-14 sm:h-16 pl-12 pr-5 w-full font-body-md text-base sm:text-lg text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none transition-all" 
                      placeholder="artista@scribbler.com" 
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm sm:text-base font-bold text-on-surface-variant ml-1">Elegir Rol</label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="cursor-pointer">
                      <input 
                        type="radio" 
                        name="role" 
                        className="peer hidden" 
                        checked={signupRole === 'fan'}
                        onChange={() => setSignupRole('fan')}
                      />
                      <div className="border-2 border-outline-variant/60 peer-checked:border-primary-container peer-checked:bg-primary-container/10 rounded-xl py-4 px-4 text-center transition-all flex flex-col items-center">
                        <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-secondary block mb-2" />
                        <span className="text-sm sm:text-base font-extrabold text-on-surface-variant peer-checked:text-primary-container select-none">Soy Fan</span>
                      </div>
                    </label>

                    <label className="cursor-pointer">
                      <input 
                        type="radio" 
                        name="role" 
                        className="peer hidden" 
                        checked={signupRole === 'artist'}
                        onChange={() => setSignupRole('artist')}
                      />
                      <div className="border-2 border-outline-variant/60 peer-checked:border-primary-container peer-checked:bg-primary-container/10 rounded-xl py-4 px-4 text-center transition-all flex flex-col items-center">
                        <Brush className="w-6 h-6 sm:w-7 sm:h-7 text-tertiary block mb-2" />
                        <span className="text-sm sm:text-base font-extrabold text-on-surface-variant peer-checked:text-primary-container select-none">Soy Artista</span>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm sm:text-base font-bold text-on-surface-variant ml-1">Elige tu Avatar de Perfil</label>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 pt-1">
                    {AVATAR_PRESETS.map((url, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSignupAvatar(url)}
                        className={`relative aspect-square rounded-full overflow-hidden border-2 transition-all p-0 cursor-pointer ${
                          signupAvatar === url
                            ? 'border-primary scale-110 ring-4 ring-primary-container/20'
                            : 'border-outline-variant hover:border-primary/50'
                        }`}
                      >
                        <img src={url} alt={`Avatar Preset ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm sm:text-base font-bold text-on-surface-variant ml-1">Contraseña</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/60" />
                    <input 
                      type="password"
                      required
                      value={signupPass}
                      onChange={(e) => setSignupPass(e.target.value)}
                      className="bg-surface-container-low border border-outline-variant rounded-xl h-14 sm:h-16 pl-12 pr-5 w-full font-body-md text-base sm:text-lg text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none transition-all" 
                      placeholder="Mínimo 6 caracteres" 
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="bg-primary-container text-on-primary-container h-14 sm:h-16 rounded-full font-bold text-base sm:text-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all mt-2 cursor-pointer"
                >
                  Crear Cuenta
                </button>
              </motion.form>
            )}

          </div>

          {/* Social Authentication */}
          <div className="flex flex-col gap-4 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-3">
              <div className="h-px flex-grow bg-outline-variant/30" />
              <span className="text-xs sm:text-sm uppercase font-black tracking-widest text-on-surface-variant px-2 select-none">o continúa con</span>
              <div className="h-px flex-grow bg-outline-variant/30" />
            </div>

            <div className="flex gap-6 justify-center flex-wrap">
              <button 
                type="button"
                onClick={() => handleSocialClick('Google')}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-outline-variant/30 bg-surface-container-high hover:bg-surface-variant hover:border-primary/30 transition-all flex items-center justify-center active:scale-90 cursor-pointer shadow-sm"
                title="Continuar con Google"
              >
                <img 
                  alt="Google" 
                  className="w-7 h-7 sm:w-8 sm:h-8 select-none" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdSGHY19wE5ZjX5PVpcrBFLz88gEjxg4bdJ0Cm1DFw-iSYSbIsVrCUxNM8v_ocYHQzySG4lCx-8omtXsUVSE6kOAkPyPysKz4-PnoLCteEx6wLfzrLNOq_mIlfHzBISL0F5K5Qb47noOVoaoPMF05WFXDPHJu9KmD4bIqbJ9rI1_6kUTK0iSk95_-W2__6pCzDm2oB18OO9B99zw_pMu5fVRB160Oop2vECHKlCJfV8wZMAyVOvWfiWDqjN8yQpq9y5VCTXFtSR9No"
                />
              </button>

              <button 
                type="button"
                onClick={() => handleSocialClick('LinkedIn')}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-outline-variant/30 bg-surface-container-high hover:bg-surface-variant hover:border-primary/30 transition-all flex items-center justify-center active:scale-90 cursor-pointer shadow-sm"
                title="Continuar con LinkedIn"
              >
                <img 
                  alt="LinkedIn" 
                  className="w-7 h-7 sm:w-8 sm:h-8 select-none" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjYgNli0XxBynPq5II5wkuQsjtOS4PuuLOh1LMMXZRwpiXGmkLRotFTvWf1b2QsLoDyhNBgF1sBG4aVjfD5jQDPn2DW7VkguCgoMM3L3V9_cfphvU6928LpSMV2zM_tV6jboMD9q2DJMH5YdoN_HD4jKOhjlAjvXfTr26za-F9xmqqfZbezVxhyuS4G_srWZrWVf9XqLyg2vrMA4c_lYEnr78WdeAgMLvhH1ACwCrV_ax_1Dv19hVZ8M06NJGpiZU3MsUfL3aNUw3_"
                />
              </button>

              <button 
                type="button"
                onClick={() => handleSocialClick('Facebook')}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-outline-variant/30 bg-surface-container-high hover:bg-surface-variant hover:border-primary/30 transition-all flex items-center justify-center active:scale-90 cursor-pointer shadow-sm"
                title="Continuar con Facebook"
              >
                <img 
                  alt="Facebook" 
                  className="w-7 h-7 sm:w-8 sm:h-8 select-none" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuATuUx0VkpsMkXA-gu9DhHV1uUwtB3h_59N_i-_-lAOfUM1Dj56kOPdVj_RjyL2OYIdQwhbfw9ow5aSjBYXEzEvnP1tVP3fAx-uqOI-p79ITw6EDGmVHUAqDIQhg5_x9rTTakKuf8Moh0SnpaqXTBokzBzcuR681_53YABpDt5oanoe3Nvtz9M9V3jK4uAQ519KXuCAdf3vF_g7C9wARLi3jwyKGQBj6D3QFJ_0CRRkYaD5eRHuKoVELJsE3JqWW6uaMw_vu6wgH41X"
                />
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-3 border-t border-outline-variant/10 max-w-2xl mx-auto w-full">
            <p className="text-xs sm:text-sm text-on-surface-variant/80 font-semibold leading-tight">
              Al continuar, aceptas nuestros <a href="#" className="text-primary hover:underline font-bold">Términos de Servicio y Privacidad</a>.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}