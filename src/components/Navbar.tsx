/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Sun, Moon, Sparkles, User, LayoutDashboard, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  user: UserProfile | null;
  onLogout: () => void;
}

export default function Navbar({
  currentView,
  onNavigate,
  isDarkMode,
  onToggleTheme,
  user,
  onLogout,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'landing', label: 'Inicio', icon: Compass },
    { id: 'fan-club', label: 'Club de Fans', icon: Sparkles },
    { id: 'profile', label: 'Mi Perfil', icon: User },
    { id: 'admin', label: 'Admin', icon: LayoutDashboard },
  ];

  return (
    <header className="fixed top-0 w-full z-50 border-b border-outline-variant/20 bg-surface/85 backdrop-blur-md transition-colors duration-300">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 w-full max-w-7xl mx-auto">
        
        {/* Brand Logo with Orange-Yellow Graphic Style */}
        <div 
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 cursor-pointer group"
          id="nav-logo-container"
        >
          <div className="w-10 h-10 rounded-xl relative flex items-center justify-center overflow-hidden border border-outline-variant/30 bg-surface-container shadow-sm group-hover:border-primary-container/40 transition-colors">
            {/* Custom SVG inside depicting the S design from the screenshot */}
            <svg viewBox="0 0 100 100" className="w-8 h-8">
              <rect x="15" y="15" width="70" height="70" rx="20" fill="none" stroke="currentColor" strokeWidth="10" className="text-on-surface-variant/40" />
              <path 
                d="M 30,35 C 30,30 70,30 70,45 C 70,60 30,55 30,70 C 30,80 70,80 70,75" 
                fill="none" 
                stroke="url(#scribbler-gradient)" 
                strokeWidth="12" 
                strokeLinecap="round" 
              />
              <defs>
                <linearGradient id="scribbler-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#ffe083" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse"></span>
          </div>
          <span className="text-headline-md font-extrabold text-primary-container tracking-tight group-hover:text-primary transition-colors">
            Scribbler
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2" id="desktop-nav-links">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative px-4 py-2 rounded-xl text-body-md font-medium flex items-center gap-1.5 transition-all duration-200 active:scale-95 ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/30'
                }`}
                id={`nav-${item.id}`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-xs" id="nav-actions">
          {/* Light/Dark mode dynamic toggle with animation */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onToggleTheme}
            className="p-3.5 rounded-full hover:bg-surface-variant/40 text-primary transition-all duration-200 active:scale-95"
            aria-label="Toggle theme"
            id="theme-toggle-btn"
          >
            <AnimatePresence mode="wait">
              {isDarkMode ? (
                <motion.div
                  key="moon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Moon className="w-5 h-5 text-secondary" />
                </motion.div>
              ) : (
                <motion.div
                  key="sun"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Sun className="w-5 h-5 text-primary-container" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* User Sign-In/Profile controls */}
          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-outline-variant/30">
              <button
                onClick={() => onNavigate('profile')}
                className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border-2 border-primary hover:border-secondary transition-colors focus:ring-2 focus:ring-primary outline-none focus:ring-offset-2 focus:ring-offset-background"
                title={`${user.name} - ${user.tier}`}
                id="user-profile-avatar-btn"
              >
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </button>
              <button
                onClick={onLogout}
                className="hidden md:flex p-2 rounded-xl text-on-surface-variant hover:text-error hover:bg-error-container/10 transition-all text-xs font-semibold"
                id="user-logout-btn"
              >
                Salir
              </button>
            </div>
          ) : (
            <button
              onClick={() => onNavigate('auth')}
              className="bg-primary-container text-on-primary-container hover:bg-primary-container/90 px-5 h-10 rounded-full font-bold text-label-md transition-all duration-200 active:scale-95 shadow-md flex items-center gap-1.5"
              id="user-login-redirect-btn"
            >
              <User className="w-4 h-4" />
              Ingresar
            </button>
          )}

          {/* Mobile Hamburguer button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-on-surface-variant hover:text-on-surface focus:outline-none focus:ring-2 focus:ring-primary ml-1"
            aria-label="Toggle navigation drawer"
            id="mobile-drawer-toggle"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation with Motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="md:hidden border-t border-outline-variant/20 bg-surface overflow-hidden"
            id="mobile-nav-drawer"
          >
            <div className="px-margin-mobile py-4 flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium text-body-md flex items-center gap-3 transition-colors ${
                      isActive
                        ? 'bg-primary-container/15 text-primary font-bold'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/20'
                    }`}
                    id={`mobile-nav-${item.id}`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                );
              })}

              {!user && (
                <button
                  onClick={() => {
                    onNavigate('auth');
                    setIsOpen(false);
                  }}
                  className="mt-2 w-full justify-center bg-primary-container text-on-primary-container py-3 rounded-xl font-bold flex items-center gap-2 shadow-sm"
                  id="mobile-nav-login"
                >
                  <User className="w-5 h-5" />
                  Iniciar Sesión
                </button>
              )}

              {user && (
                <button
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="mt-2 w-full justify-center bg-error/10 text-error hover:bg-error/20 py-3 rounded-xl font-bold flex items-center gap-2"
                  id="mobile-nav-logout"
                >
                  Cerrar Sesión
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
