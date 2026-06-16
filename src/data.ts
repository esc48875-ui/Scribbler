/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, FeedItem, Artwork, Service, Artist, UserProfile } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '9821',
    client: 'Neon Pulse',
    service: '2D Motion Graphics',
    status: 'Production',
    initials: 'NP',
    colorClass: 'text-tertiary-container bg-tertiary-container/10 border-tertiary-container/30',
  },
  {
    id: '4432',
    client: 'Cosmic Fox',
    service: 'Character Design',
    status: 'Pending Review',
    initials: 'CF',
    colorClass: 'text-secondary bg-secondary/10 border-secondary/30',
  },
  {
    id: '1109',
    client: 'Steel Titan',
    service: '3D Rigging',
    status: 'Completed',
    initials: 'ST',
    colorClass: 'text-primary-container bg-primary-container/10 border-primary-container/30',
  },
  {
    id: '7765',
    client: 'Ghost Woods',
    service: 'VFX Post-Production',
    status: 'On Hold',
    initials: 'GW',
    colorClass: 'text-error bg-error/10 border-error/30',
  },
];

export const INITIAL_FEED: FeedItem[] = [
  {
    id: 'feed-1',
    user: 'Alex River',
    action: 'Joined "Silver Tier"',
    time: '2m ago',
    type: 'silver',
  },
  {
    id: 'feed-2',
    user: 'Sora Studio',
    action: 'Ordered Layout Pack',
    time: '15m ago',
    type: 'layout',
  },
  {
    id: 'feed-3',
    user: 'Luna Moon',
    action: 'Joined "Gold Tier"',
    time: '1h ago',
    type: 'gold',
  },
  {
    id: 'feed-4',
    user: 'Quick Pulse',
    action: 'New Comment on Post #44',
    time: '3h ago',
    type: 'comment',
  },
];

export const INITIAL_ARTWORKS: Artwork[] = [
  {
    id: 'art-1',
    title: 'Cyber-Dynasty: Issue #01',
    description: 'Continuación épica de la saga neotokyo. Una fusión de luz de neón e intriga futurista en las calles de la metrópolis animada.',
    imageUrl: 'https://i.pinimg.com/originals/c4/81/85/c4818517bfabf09b1dc3c50d516ec02e.gif',
    isFeatured: true,
    likes: 342,
    hasLiked: true,
  },
  {
    id: 'art-2',
    title: 'Elemental Mage',
    description: 'Boceto animado original capturando la inmensa magia cósmica e invocación arcana celestial.',
    imageUrl: 'https://i.pinimg.com/originals/59/91/a5/5991a5e04593371f6dc994f71cf12e90.gif',
    likes: 219,
    hasLiked: false,
  },
  {
    id: 'art-3',
    title: 'Vanguard Squad',
    description: 'Estudio de acción dinámica para la secuencia de combate principal animada en el episodio central.',
    imageUrl: 'https://i.pinimg.com/736x/c2/c5/28/c2c5282628ffac3191de31ba3058b801.jpg',
    likes: 185,
    hasLiked: false,
  },
  {
    id: 'art-4',
    title: 'Iron Ronin',
    description: 'Guerrero mecánico de élite operando en la penumbra crepuscular del desierto distópico.',
    imageUrl: 'https://i.pinimg.com/webp/736x/91/4b/66/914b6675fa6eb50d2b5305b647263091.webp',
    likes: 294,
    hasLiked: false,
  },
  {
    id: 'art-5',
    title: 'Sketch Lab',
    description: 'Ilustración íntima de la mesa de animación y bocetado creativo del estudio central.',
    imageUrl: 'https://i.pinimg.com/736x/f0/bd/97/f0bd976778261e6e1ce72dc42a00c96c.jpg',
    likes: 112,
    hasLiked: false,
  },
];

export const SERVICES: Service[] = [
  {
    id: 'srv-1',
    title: 'Diseño de Personajes',
    description: 'Damos alma y personalidad a tus protagonistas con diseños únicos que destacan en cualquier medio.',
    iconName: 'Sparkles',
  },
  {
    id: 'srv-2',
    title: 'Escenarios',
    description: 'Construimos mundos inmersivos, desde paisajes fantásticos hasta entornos urbanos hiperdetallados.',
    iconName: 'Mountain',
  },
  {
    id: 'srv-3',
    title: 'Ilustración Digital',
    description: 'Arte de alto impacto para portadas, material promocional y contenido narrativo de primer nivel.',
    iconName: 'Brush',
  },
];

export const ARTISTS: Artist[] = [
  {
    id: 'artist-1',
    name: 'Mateo Rivera',
    role: 'ILUSTRADOR SENIOR',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80',
  },
  {
    id: 'artist-2',
    name: 'Elena Soler',
    role: 'ANIMADORA 2D',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&h=300&q=80',
  },
  {
    id: 'artist-3',
    name: 'Hugo Vargas',
    role: 'CONCEPT ARTIST',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80',
  },
  {
    id: 'artist-4',
    name: 'Sofia Luna',
    role: 'DIRECTORA DE ARTE',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&h=300&q=80',
  },
];

export const DEFAULT_USER: UserProfile = {
  name: 'Alex Scribbler',
  role: 'artist',
  tier: 'Socio Premium',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdz7Go1aPNfWn8cOmiJLnQZm5yCNW5GLPuUKcoh8C_cqUo5W5F4Ttx1JJI_Eshn_7TsHjMZBaoOi_nRyrZgX9RP0PhWvs-Q8Gg0nmxFJQqu3v3qZl09y0g2WR9eIrZ_o2tM_iIhWv4ovBPeUqqxhJ3BqdTwp8tznqm1WtkWUpJjCfPUgUvLMpoBZzLMIw81cWyfeT4R1xL_xw_EBXdDBwRdq6aFnlyPKYDar_DAPvfg5ePZQVOsgvtCLzros7I21bI_7TTekOXajpJ',
  description: 'Curador de historias, amante del trazo dinámico y coleccionista de universos animados desde 1994.',
  stats: {
    obrasSeguidas: 128,
    comentarios: 42,
    puntosFan: '1.2k',
  },
};
