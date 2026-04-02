export interface PhotoFilter {
  id: string;
  name: string;
  emoji: string;
  style: {
    opacity?: number;
    overlayColor?: string;
    overlayOpacity?: number;
    brightness?: number;
    tintColor?: string;
  };
}

export const FILTERS: PhotoFilter[] = [
  {
    id: 'normal',
    name: 'Normal',
    emoji: '📷',
    style: {},
  },
  {
    id: 'warm',
    name: 'Sicak',
    emoji: '🌅',
    style: {
      overlayColor: '#FF8C00',
      overlayOpacity: 0.2,
    },
  },
  {
    id: 'cool',
    name: 'Serin',
    emoji: '❄️',
    style: {
      overlayColor: '#00BFFF',
      overlayOpacity: 0.2,
    },
  },
  {
    id: 'pink',
    name: 'Pembe',
    emoji: '🌸',
    style: {
      overlayColor: '#FF69B4',
      overlayOpacity: 0.25,
    },
  },
  {
    id: 'vintage',
    name: 'Eski',
    emoji: '📜',
    style: {
      overlayColor: '#D4A574',
      overlayOpacity: 0.3,
    },
  },
  {
    id: 'green',
    name: 'Yesil',
    emoji: '🍀',
    style: {
      overlayColor: '#32CD32',
      overlayOpacity: 0.2,
    },
  },
  {
    id: 'purple',
    name: 'Mor',
    emoji: '💜',
    style: {
      overlayColor: '#9B59B6',
      overlayOpacity: 0.25,
    },
  },
  {
    id: 'golden',
    name: 'Altin',
    emoji: '✨',
    style: {
      overlayColor: '#FFD700',
      overlayOpacity: 0.2,
    },
  },
  {
    id: 'sunset',
    name: 'Gunbatimi',
    emoji: '🌇',
    style: {
      overlayColor: '#FF4500',
      overlayOpacity: 0.2,
    },
  },
  {
    id: 'ocean',
    name: 'Okyanus',
    emoji: '🌊',
    style: {
      overlayColor: '#006994',
      overlayOpacity: 0.2,
    },
  },
];
