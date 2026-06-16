/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  client: string;
  service: string;
  status: 'Production' | 'Pending Review' | 'Completed' | 'On Hold';
  initials: string;
  colorClass: string; // for pill text etc
}

export interface FeedItem {
  id: string;
  user: string;
  action: string;
  time: string;
  type: 'silver' | 'gold' | 'layout' | 'comment';
}

export interface Artwork {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  isFeatured?: boolean;
  likes: number;
  hasLiked?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Artist {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface UserProfile {
  name: string;
  role: 'fan' | 'artist';
  tier: 'Básico' | 'Socio Premium';
  avatarUrl: string;
  description: string;
  stats: {
    obrasSeguidas: number;
    comentarios: number;
    puntosFan: string;
  };
}
