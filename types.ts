
// FIX: Import ComponentType from react to resolve the 'React' namespace error.
import type { ComponentType } from 'react';

export interface Artist {
  name: string;
  bio: string;
  imageUrl: string;
}

export interface Track {
  id: number;
  title: string;
  artist: string;
  duration: number;
  coverArtUrl: string;
  downloadUrl: string;
  genre: string;
  releaseYear: number;
  bpm: number;
  downloadCount: number;
  featured?: boolean;
}

export interface Release {
  id: number;
  title: string;
  year: number;
  type: 'EP' | 'Album' | 'Single';
  coverArtUrl:string;
  streamUrl: string;
  description?: string;
  tracklist?: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  // FIX: Use the imported ComponentType instead of React.ComponentType.
  icon: ComponentType<{ className?: string }>;
}

export interface Event {
  id: number;
  date: string;
  title: string;
  location: string;
  description: string;
}

export interface NewsArticle {
  id: number;
  date: string;
  title: string;
  snippet: string;
  url: string;
}

export interface Video {
  id: string; // YouTube video ID
  title: string;
  description: string;
}

export interface SoundCloudEmbed {
  id: number;
  title: string;
  embedUrl: string;
}

export interface Partner {
  id: number;
  name: string;
  logoUrl: string;
  websiteUrl: string;
  color: string;
}

export interface FanSubmission {
  id: number;
  username: string;
  caption: string;
  imageUrl: string;
}

export interface LabelInfo {
  name: string;
  tagline: string;
  description: string;
  philosophy: string[];
  websiteUrl: string;
}