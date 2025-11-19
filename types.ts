
export enum CameraMode {
  SINGLE = 'SINGLE',
  BURST = 'BURST',
  TIMER = 'TIMER',
}

export interface Filter {
  id: string;
  name: string;
  cssFilter: string; // The CSS filter string
  overlayColor?: string; // Optional colored overlay
}

export interface Sticker {
  id: string;
  url: string;
  label: string;
}

export interface PlacedSticker {
  id: string;
  stickerId: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export interface PhotoData {
  id: string;
  dataUrl: string;
  timestamp: number;
  caption: string;
  filterId: string;
  rotation: number; // Random rotation for scatter effect
  x: number; // Random X position
  y: number; // Random Y position
  developed: boolean;
  stickers: PlacedSticker[];
}

export interface StatsData {
  name: string;
  value: number;
}
