/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import LandingView from './components/LandingView';
import FanClubView from './components/FanClubView';
import ProfileView from './components/ProfileView';
import DashboardView from './components/DashboardView';
import AuthView from './components/AuthView';
import Footer from './components/Footer';
import { DEFAULT_USER } from './data';
import { UserProfile } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [user, setUser] = useState<UserProfile | null>(DEFAULT_USER);

  // Sync theme with document class on start or transition
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Upgrade user tier callback
  const handleUpgradeUser = (newTier: 'Básico' | 'Socio Premium') => {
    if (!user) return;
    setUser({
      ...user,
      tier: newTier,
      stats: {
        ...user.stats,
        // Upgrade statistics nicely
        obrasSeguidas: newTier === 'Socio Premium' ? user.stats.obrasSeguidas + 50 : user.stats.obrasSeguidas,
        puntosFan: newTier === 'Socio Premium' ? '5.2k' : user.stats.puntosFan,
      }
    });
  };

  // Editing profile callback
  const handleUpdateProfile = (name: string, description: string, avatarUrl: string) => {
    if (!user) return;
    setUser({
      ...user,
      name,
      description,
      avatarUrl
    });
  };

  // Switch authentication updates
  const handleLoginSuccess = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    setCurrentView('profile'); // redirect seamlessly to profile upon log in
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('landing');
  };

  // Dynamic component routing helper with smooth slide-up animation
  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingView onNavigate={setCurrentView} />;
      case 'fan-club':
        return (
          <FanClubView 
            user={user} 
            onUpgradeUser={handleUpgradeUser} 
            onNavigate={setCurrentView} 
          />
        );
      case 'profile':
        if (!user) {
          return <AuthView onLoginSuccess={handleLoginSuccess} />;
        }
        return <ProfileView user={user} onUpdateProfile={handleUpdateProfile} />;
      case 'admin':
        return <DashboardView />;
      case 'auth':
        return <AuthView onLoginSuccess={handleLoginSuccess} />;
      default:
        return <LandingView onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-sans transition-colors duration-300">
      
      {/* Universal navigation bar */}
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        user={user}
        onLogout={handleLogout}
      />

      {/* Primary view content canvas with responsive spacing */}
      <main className="flex-grow pt-24 pb-12 px-margin-mobile md:px-margin-desktop max-w-7xl w-full mx-auto relative z-10">
        
        {/* Soft layout transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            id="view-animation-wrapper"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>

      </main>

      {/* Universal footer */}
      <Footer onNavigate={setCurrentView} />

    </div>
  );
}
