/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Edit3, Settings, Heart, Plus, Check, X, Image as ImageIcon, Sparkles, Star } from 'lucide-react';
import { UserProfile, Artwork } from '../types';
import { INITIAL_ARTWORKS } from '../data';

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

interface ProfileViewProps {
  user: UserProfile;
  onUpdateProfile: (name: string, description: string, avatarUrl: string) => void;
}

export default function ProfileView({ user, onUpdateProfile }: ProfileViewProps) {
  const [artworks, setArtworks] = useState<Artwork[]>(INITIAL_ARTWORKS);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user.name);
  const [editedDescription, setEditedDescription] = useState(user.description);
  const [editedAvatar, setEditedAvatar] = useState(user.avatarUrl);
  const [notice, setNotice] = useState<string | null>(null);

  // New favorite upload modal states
  const [isAddingFav, setIsAddingFav] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newImageCategory, setNewImageCategory] = useState('cyber');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  const handleSaveProfile = () => {
    onUpdateProfile(editedName, editedDescription, editedAvatar);
    setIsEditing(false);
    setNotice('¡Perfil editado con éxito!');
    setTimeout(() => setNotice(null), 3000);
  };

  const handleToggleLike = (id: string) => {
    setArtworks(prev =>
      prev.map(art => {
        if (art.id === id) {
          const hasLiked = !art.hasLiked;
          return {
            ...art,
            hasLiked,
            likes: hasLiked ? art.likes + 1 : art.likes - 1,
          };
        }
        return art;
      })
    );
  };

  const handleCreateFavorite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    // Set photo category map using high-fidelity Pinterest assets
    const categoryPics: Record<string, string> = {
      cyber: 'https://i.pinimg.com/originals/c4/81/85/c4818517bfabf09b1dc3c50d516ec02e.gif',
      magic: 'https://i.pinimg.com/originals/59/91/a5/5991a5e04593371f6dc994f71cf12e90.gif',
      squad: 'https://i.pinimg.com/736x/c2/c5/28/c2c5282628ffac3191de31ba3058b801.jpg',
      ronin: 'https://i.pinimg.com/webp/736x/91/4b/66/914b6675fa6eb50d2b5305b647263091.webp',
      sketch: 'https://i.pinimg.com/736x/f0/bd/97/f0bd976778261e6e1ce72dc42a00c96c.jpg',
    };

    const newArt: Artwork = {
      id: `art-${Date.now()}`,
      title: newTitle,
      description: newDescription || 'Sin descripción adicional.',
      imageUrl: categoryPics[newImageCategory] || categoryPics.cyber,
      likes: Math.floor(Math.random() * 50) + 12,
      hasLiked: false,
    };

    setArtworks([newArt, ...artworks]);
    
    // reset form
    setNewTitle('');
    setNewDescription('');
    setNewImageCategory('cyber');
    setIsAddingFav(false);
  };

  return (
    <div className="flex flex-col gap-lg pb-12 relative" id="profile-container">
      
      {/* Dynamic Grid Halo/Dot backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffe083_8%,transparent_10%)] bg-[size:16px_16px] opacity-5 pointer-events-none" />

      {/* Local Feedback Notice Toast */}
      <AnimatePresence>
        {notice && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-primary/20 border border-primary/40 text-on-surface p-3.5 rounded-2xl text-xs font-bold text-center shadow-md flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4 text-primary" />
            {notice}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Header Card */}
      <section className="bg-surface-container-high/80 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-outline-variant/20 shadow-xl overflow-hidden relative">
        <div className="absolute -right-20 -top-20 w-60 h-60 bg-secondary/10 rounded-full blur-[80px]" />
        
        <div className="flex flex-col items-center text-center relative z-10" id="profile-card-inner">
          
          {/* Main User Avatar */}
          <div className="relative group mb-4">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-primary shadow-xl flex">
              <img 
                src={user.avatarUrl} 
                alt={user.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
              />
            </div>
            <div className="absolute -bottom-2 scale-90 md:scale-100 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary px-3 py-0.5 rounded-full text-xs font-black tracking-widest flex items-center gap-1 shadow-md border border-on-secondary/30 uppercase">
              <Star className="w-3.5 h-3.5 fill-current" />
              Socio
            </div>
          </div>

          <div className="flex flex-col items-center">
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-on-surface font-extrabold mb-1">
              {user.name}
            </h1>
            <div className="inline-block bg-primary-container/10 border border-primary-container/30 text-primary px-3 py-1 rounded-full text-xs font-bold mb-4">
              {user.tier}
            </div>
            <p className="text-sm md:text-base text-on-surface-variant max-w-xl leading-relaxed mb-6">
              {user.description}
            </p>

            {/* Edit triggers buttons row */}
            <div className="flex flex-wrap justify-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setIsEditing(true)}
                className="px-5 h-10 bg-primary-container text-on-primary-container rounded-xl font-bold text-xs hover:shadow-md hover:-translate-y-0.5 w-full sm:w-auto transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                id="profile-edit-btn"
              >
                <Edit3 className="w-4 h-4" />
                Editar Perfil
              </button>
              <button
                onClick={() => {
                  setNotice("Menú de configuración cargado correctamente.");
                  setTimeout(() => setNotice(null), 3000);
                }}
                className="px-5 h-10 bg-surface-container-high text-on-surface rounded-xl font-bold text-xs border border-outline-variant/30 hover:bg-surface-variant w-full sm:w-auto transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                id="profile-settings-btn"
              >
                <Settings className="w-4 h-4" />
                Configuración
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Statistics counters column */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-md" id="profile-stats">
        {[
          { label: 'Obras Seguidas', val: user.stats.obrasSeguidas, desc: 'Favoritos de la comunidad' },
          { label: 'COMENTARIOS', val: user.stats.comentarios, desc: 'Aportes activos en foros' },
          { label: 'Puntos Fan', val: user.stats.puntosFan, desc: 'Nivel acumulado de fidelidad' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 text-center flex flex-col items-center">
            <span className="text-on-surface-variant uppercase tracking-widest text-xs mb-1 font-bold">
              {stat.label}
            </span>
            <span className="font-display text-3xl md:text-4xl text-primary-container font-black">
              {stat.val}
            </span>
            <span className="text-xs text-on-surface-variant/80 mt-1">
              {stat.desc}
            </span>
          </div>
        ))}
      </section>

      {/* Mis Favoritos list section */}
      <section className="flex flex-col gap-md" id="favorites-section">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface">Mis Favoritos</h2>
            <p className="text-sm text-on-surface-variant">Tus obras y personajes favoritos guardados.</p>
          </div>
          <button 
            onClick={() => setIsAddingFav(true)}
            className="h-10 px-4 bg-secondary text-on-secondary rounded-xl font-bold text-xs flex items-center gap-1 hover:shadow-md cursor-pointer transition-all"
            id="add-favorite-trigger-btn"
          >
            <Plus className="w-4 h-4" />
            Nueva Obra
          </button>
        </div>

        {/* Form Modal mock for uploading a new Favorite item */}
        <AnimatePresence>
          {isAddingFav && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              id="upload-favorite-modal-backdrop"
            >
              <motion.form
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                onSubmit={handleCreateFavorite}
                className="bg-surface-container border border-outline-variant p-6 rounded-3xl max-w-md w-full flex flex-col gap-4 shadow-2xl relative"
                id="upload-favorite-form"
              >
                <button
                  type="button"
                  onClick={() => setIsAddingFav(false)}
                  className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface border border-outline-variant/20 rounded-full p-1"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  <ImageIcon className="text-primary-container w-5 h-5" />
                  <h3 className="font-display text-lg font-bold text-on-surface">Agregar Obra a Favoritos</h3>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-on-surface-variant">Título</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Ej. Cyber-Dynasty: Issue #02"
                    className="bg-surface-container-low border border-outline-variant h-11 rounded-lg px-3 text-body-md text-on-surface outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-on-surface-variant">Descripción Corta</label>
                  <textarea
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Descripción o comentario..."
                    className="bg-surface-container-low border border-outline-variant h-20 rounded-lg p-3 text-body-md text-on-surface outline-none focus:ring-1 focus:ring-primary resize-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface-variant">Estilo / Ilustración</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-sm">
                    {['cyber', 'magic', 'squad', 'ronin', 'sketch'].map((cat) => (
                      <label key={cat} className="cursor-pointer">
                        <input
                          type="radio"
                          name="fav_category"
                          value={cat}
                          checked={newImageCategory === cat}
                          onChange={() => setNewImageCategory(cat)}
                          className="peer hidden"
                        />
                        <div className="border border-outline-variant peer-checked:border-primary peer-checked:bg-primary/10 rounded-xl py-2 px-3 text-center text-xs font-bold text-on-surface-variant peer-checked:text-primary uppercase select-none transition-all">
                          {cat}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-container text-on-primary-container h-11 rounded-xl font-bold text-xs mt-2 select-none shadow-md cursor-pointer"
                >
                  Publicar en Favoritos
                </button>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Favorite Artwork Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md" id="favorites-artwork-grid">
          <AnimatePresence>
            {artworks.map((art: Artwork) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={art.id}
                className="bg-surface-container pb-4 rounded-3xl overflow-hidden border border-outline-variant/10 shadow-md group relative hover:shadow-xl transition-all flex flex-col"
                id={`fav-artwork-${art.id}`}
              >
                {/* Artwork Area with Badge overlay - clickable for Lightbox preview */}
                <div 
                  className="aspect-video relative overflow-hidden bg-surface-container-high flex shrink-0 justify-center items-center cursor-zoom-in"
                  onClick={() => setSelectedArtwork(art)}
                  title="Ampliar obra"
                >
                  <img 
                    src={art.imageUrl} 
                    alt={art.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Glass indicator on hover */}
                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="bg-surface-lowest/90 text-on-surface text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                      Visualizar Obra
                    </span>
                  </div>

                  {art.isFeatured && (
                    <div className="absolute top-3 left-3 bg-secondary text-on-secondary px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
                      DESTACADO
                    </div>
                  )}

                  {/* Absolute Like Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleLike(art.id);
                    }}
                    className={`absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors cursor-pointer z-10 ${
                      art.hasLiked
                        ? 'bg-rose-500 text-white'
                        : 'bg-surface-container/80 text-on-surface hover:text-rose-500'
                    }`}
                    title="Dar Like"
                  >
                    <Heart className={`w-5 h-5 ${art.hasLiked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Description Space */}
                <div className="px-5 pt-4 flex-grow flex flex-col">
                  <h3 className="font-headline-md text-body-lg text-on-surface font-extrabold mb-1">
                    {art.title}
                  </h3>
                  <p className="text-body-md text-on-surface-variant flex-grow text-xs leading-relaxed mb-4">
                    {art.description}
                  </p>
                  
                  <div className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant/80">
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    <span>{art.likes} likes</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Fullscreen Artwork Lightbox Modal - keeps details completely intact without cropping */}
      <AnimatePresence>
        {selectedArtwork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArtwork(null)}
            className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[85vh] flex flex-col bg-surface-container rounded-3xl overflow-hidden border border-outline-variant/20 shadow-2xl cursor-default"
            >
              {/* Header Close button */}
              <div className="absolute top-4 right-4 z-10">
                <button
                  onClick={() => setSelectedArtwork(null)}
                  className="w-10 h-10 rounded-full bg-surface-container/85 text-on-surface hover:text-primary border border-outline-variant/30 flex items-center justify-center cursor-pointer shadow-md"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Responsive main preview container - object-contain ensures zero cropping */}
              <div className="flex-1 overflow-hidden flex items-center justify-center bg-surface-container-lowest/50 p-4 sm:p-6 md:p-8 min-h-[250px] max-h-[60vh]">
                <img
                  src={selectedArtwork.imageUrl}
                  alt={selectedArtwork.title}
                  className="max-w-full max-h-full object-contain rounded-2xl select-none shadow-lg"
                />
              </div>

              {/* Meta fields */}
              <div className="p-6 bg-surface-container border-t border-outline-variant/10">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-display font-extrabold text-lg md:text-xl text-on-surface mb-2">
                      {selectedArtwork.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant max-w-2xl leading-relaxed">
                      {selectedArtwork.description}
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center gap-1.5 bg-rose-500/10 text-rose-500 px-3.5 py-1.5 rounded-full text-xs font-bold">
                    <Heart className="w-4 h-4 fill-current text-rose-500" />
                    <span>{selectedArtwork.likes} likes</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Beautiful Focused Profile Edit Modal Dialog */}
      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsEditing(false)}
            id="profile-edit-modal-wrapper"
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-surface-container border border-outline-variant/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
              id="profile-edit-modal-card"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-primary" />
                  <h2 className="font-display text-xl font-extrabold text-on-surface">Actualizar Datos</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="w-10 h-10 rounded-full bg-surface-container-high hover:bg-surface-variant border border-outline-variant/30 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5 text-on-surface-variant" />
                </button>
              </div>

              {/* Form Body */}
              <div className="p-6 sm:p-8 flex flex-col gap-5 overflow-y-auto max-h-[70vh]">
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-on-surface-variant text-xs font-black uppercase tracking-wider">Nombre Completo</label>
                  <input 
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant/40 h-11 rounded-xl px-4 text-sm text-on-surface font-medium outline-none focus:ring-2 focus:ring-primary/80 focus:border-transparent transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-on-surface-variant text-xs font-black uppercase tracking-wider">Biografía Creativa</label>
                  <textarea 
                    value={editedDescription}
                    onChange={(e) => setEditedDescription(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant/40 h-24 rounded-xl p-3.5 text-sm text-on-surface font-medium outline-none focus:ring-2 focus:ring-primary/80 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <div className="flex flex-col gap-2.5">
                  <label className="text-on-surface-variant text-xs font-black uppercase tracking-wider">Seleccionar Avatar Preestablecido</label>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {AVATAR_PRESETS.map((url, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setEditedAvatar(url)}
                        className={`relative aspect-square rounded-full overflow-hidden border-2 transition-all p-0 cursor-pointer ${
                          editedAvatar === url
                            ? 'border-primary scale-110 ring-4 ring-primary-container/30'
                            : 'border-outline-variant hover:border-primary/50'
                        }`}
                      >
                        <img src={url} alt={`Preset ${index + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-on-surface-variant text-xs font-black uppercase tracking-wider">Imagen Avatar (Link Personalizado)</label>
                  <input 
                    type="text"
                    value={editedAvatar}
                    onChange={(e) => setEditedAvatar(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant/40 h-11 rounded-xl px-4 text-xs text-on-surface-variant font-mono outline-none focus:ring-2 focus:ring-primary/80 focus:border-transparent transition-all"
                  />
                </div>

              </div>

              {/* Modal Footer */}
              <div className="p-6 bg-surface-container-low border-t border-outline-variant/10 flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-5 h-11 bg-surface-container-high text-on-surface rounded-xl font-bold text-xs border border-outline-variant/40 hover:bg-surface-variant transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  className="px-5 h-11 bg-primary text-on-primary rounded-xl font-bold text-xs hover:shadow-lg hover:shadow-primary/20 transition-all cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rounded Floating Action Button FAB for mobile creation helper */}
      <div className="fixed bottom-6 right-6 z-40 float-right">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsAddingFav(true)}
          className="w-14 h-14 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center shadow-2xl hover:shadow-primary-container/30 border border-white/10"
          title="Agregar obra favorita"
          id="fab-main-add"
        >
          <Plus className="w-7 h-7 font-black text-on-primary-container" />
        </motion.button>
      </div>

    </div>
  );
}
