import { Filter, Sticker } from './types';

export const FILTERS: Filter[] = [
  { id: 'normal', name: 'Normal', cssFilter: 'none' },
  { id: 'vintage', name: 'Vintage', cssFilter: 'sepia(0.4) contrast(1.1) brightness(0.9) saturate(0.8)' },
  { id: 'bw', name: 'B&W', cssFilter: 'grayscale(1) contrast(1.2)' },
  { id: 'cool', name: 'Cool', cssFilter: 'hue-rotate(180deg) saturate(0.5) brightness(1.1) opacity(0.9)' },
  { id: 'dreamy', name: 'Dreamy', cssFilter: 'brightness(1.1) contrast(0.9) saturate(1.2) blur(0.5px)' },
  { id: 'film', name: 'Film', cssFilter: 'contrast(1.1) brightness(0.9) sepia(0.2)' },
  { id: 'pop', name: 'Pop Art', cssFilter: 'saturate(2) contrast(1.2)' },
];

export const STICKERS: Sticker[] = [
  { id: 'heart', url: '❤️', label: 'Heart' },
  { id: 'sparkles', url: '✨', label: 'Sparkles' },
  { id: 'star', url: '⭐', label: 'Star' },
  { id: 'flower', url: '🌸', label: 'Flower' },
  { id: 'cool', url: '😎', label: 'Cool' },
  { id: 'love', url: 'LOVE', label: 'Love Text' },
  { id: 'peace', url: '✌️', label: 'Peace' },
  { id: 'camera', url: '📷', label: 'Camera' },
  { id: 'fire', url: '🔥', label: 'Fire' },
  { id: 'party', url: '🎉', label: 'Party' },
  { id: 'music', url: '🎵', label: 'Music' },
  { id: 'date', url: 'DATE', label: 'Date' },
  { id: 'mood', url: 'MOOD', label: 'Mood' },
  { id: 'xoxo', url: 'XOXO', label: 'XOXO' },
];

export const COOL_CAPTIONS = [
  "Living my best life",
  "Just vibes",
  "Captured moments",
  "Frozen in time",
  "Nostalgia calling",
  "Sweet memories",
  "Daydreaming...",
  "Wish you were here",
  "Pure magic ✨",
  "Retro soul",
  "Golden hour forever",
  "Making history",
];

export const CAMERA_SOUND_URLS = {
  shutter: '', // Disabled
};