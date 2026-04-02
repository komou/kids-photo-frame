export interface Frame {
  id: string;
  name: string;
  emoji: string;
  borderColor: string;
  borderWidth: number;
  borderRadius: number;
  borderStyle: 'solid' | 'dashed' | 'dotted';
  decorations: Decoration[];
  backgroundColor?: string;
}

export interface Decoration {
  emoji: string;
  positions: { top?: number; bottom?: number; left?: number; right?: number; rotate?: string; size: number }[];
}

export const FRAMES: Frame[] = [
  {
    id: 'stars',
    name: 'Yildizlar',
    emoji: '⭐',
    borderColor: '#FFD700',
    borderWidth: 8,
    borderRadius: 20,
    borderStyle: 'solid',
    decorations: [
      {
        emoji: '⭐',
        positions: [
          { top: -15, left: -15, size: 30, rotate: '-15deg' },
          { top: -15, right: -15, size: 30, rotate: '15deg' },
          { bottom: -15, left: -15, size: 30, rotate: '15deg' },
          { bottom: -15, right: -15, size: 30, rotate: '-15deg' },
          { top: -15, left: '45%' as any, size: 25, rotate: '0deg' },
          { bottom: -15, left: '45%' as any, size: 25, rotate: '0deg' },
        ],
      },
      {
        emoji: '✨',
        positions: [
          { top: '30%' as any, left: -18, size: 24, rotate: '0deg' },
          { top: '30%' as any, right: -18, size: 24, rotate: '0deg' },
          { top: '60%' as any, left: -18, size: 24, rotate: '0deg' },
          { top: '60%' as any, right: -18, size: 24, rotate: '0deg' },
        ],
      },
    ],
  },
  {
    id: 'hearts',
    name: 'Kalpler',
    emoji: '💖',
    borderColor: '#FF69B4',
    borderWidth: 8,
    borderRadius: 20,
    borderStyle: 'solid',
    decorations: [
      {
        emoji: '💖',
        positions: [
          { top: -15, left: -15, size: 30, rotate: '-20deg' },
          { top: -15, right: -15, size: 30, rotate: '20deg' },
          { bottom: -15, left: -15, size: 30, rotate: '20deg' },
          { bottom: -15, right: -15, size: 30, rotate: '-20deg' },
          { top: -15, left: '30%' as any, size: 25, rotate: '0deg' },
          { top: -15, left: '60%' as any, size: 25, rotate: '0deg' },
          { bottom: -15, left: '30%' as any, size: 25, rotate: '0deg' },
          { bottom: -15, left: '60%' as any, size: 25, rotate: '0deg' },
        ],
      },
      {
        emoji: '💕',
        positions: [
          { top: '25%' as any, left: -18, size: 24, rotate: '0deg' },
          { top: '25%' as any, right: -18, size: 24, rotate: '0deg' },
          { top: '50%' as any, left: -18, size: 24, rotate: '0deg' },
          { top: '50%' as any, right: -18, size: 24, rotate: '0deg' },
          { top: '75%' as any, left: -18, size: 24, rotate: '0deg' },
          { top: '75%' as any, right: -18, size: 24, rotate: '0deg' },
        ],
      },
    ],
  },
  {
    id: 'rainbow',
    name: 'Gokkusagi',
    emoji: '🌈',
    borderColor: '#FF6B6B',
    borderWidth: 10,
    borderRadius: 25,
    borderStyle: 'solid',
    decorations: [
      {
        emoji: '🌈',
        positions: [
          { top: -20, left: '35%' as any, size: 40, rotate: '0deg' },
        ],
      },
      {
        emoji: '☁️',
        positions: [
          { top: -15, left: -10, size: 30, rotate: '0deg' },
          { top: -15, right: -10, size: 30, rotate: '0deg' },
          { bottom: -15, left: '20%' as any, size: 28, rotate: '0deg' },
          { bottom: -15, right: '20%' as any, size: 28, rotate: '0deg' },
        ],
      },
      {
        emoji: '🦋',
        positions: [
          { top: '30%' as any, left: -20, size: 28, rotate: '0deg' },
          { top: '60%' as any, right: -20, size: 28, rotate: '0deg' },
        ],
      },
    ],
  },
  {
    id: 'animals',
    name: 'Hayvanlar',
    emoji: '🐱',
    borderColor: '#8B4513',
    borderWidth: 8,
    borderRadius: 20,
    borderStyle: 'solid',
    decorations: [
      {
        emoji: '🐱',
        positions: [{ top: -18, left: -15, size: 32, rotate: '-10deg' }],
      },
      {
        emoji: '🐶',
        positions: [{ top: -18, right: -15, size: 32, rotate: '10deg' }],
      },
      {
        emoji: '🐰',
        positions: [{ bottom: -18, left: -15, size: 32, rotate: '10deg' }],
      },
      {
        emoji: '🐻',
        positions: [{ bottom: -18, right: -15, size: 32, rotate: '-10deg' }],
      },
      {
        emoji: '🦊',
        positions: [{ top: '40%' as any, left: -20, size: 28, rotate: '0deg' }],
      },
      {
        emoji: '🐼',
        positions: [{ top: '40%' as any, right: -20, size: 28, rotate: '0deg' }],
      },
      {
        emoji: '🐥',
        positions: [
          { top: -15, left: '45%' as any, size: 26, rotate: '0deg' },
          { bottom: -15, left: '45%' as any, size: 26, rotate: '0deg' },
        ],
      },
    ],
  },
  {
    id: 'flowers',
    name: 'Cicekler',
    emoji: '🌸',
    borderColor: '#FF85A2',
    borderWidth: 8,
    borderRadius: 30,
    borderStyle: 'solid',
    decorations: [
      {
        emoji: '🌸',
        positions: [
          { top: -15, left: -12, size: 28, rotate: '0deg' },
          { top: -15, right: -12, size: 28, rotate: '0deg' },
          { bottom: -15, left: -12, size: 28, rotate: '0deg' },
          { bottom: -15, right: -12, size: 28, rotate: '0deg' },
        ],
      },
      {
        emoji: '🌺',
        positions: [
          { top: -15, left: '30%' as any, size: 26, rotate: '0deg' },
          { top: -15, left: '60%' as any, size: 26, rotate: '0deg' },
          { bottom: -15, left: '30%' as any, size: 26, rotate: '0deg' },
          { bottom: -15, left: '60%' as any, size: 26, rotate: '0deg' },
        ],
      },
      {
        emoji: '🌻',
        positions: [
          { top: '25%' as any, left: -18, size: 26, rotate: '0deg' },
          { top: '50%' as any, right: -18, size: 26, rotate: '0deg' },
          { top: '75%' as any, left: -18, size: 26, rotate: '0deg' },
        ],
      },
      {
        emoji: '🌷',
        positions: [
          { top: '25%' as any, right: -18, size: 26, rotate: '0deg' },
          { top: '50%' as any, left: -18, size: 26, rotate: '0deg' },
          { top: '75%' as any, right: -18, size: 26, rotate: '0deg' },
        ],
      },
    ],
  },
  {
    id: 'princess',
    name: 'Prenses',
    emoji: '👑',
    borderColor: '#9B59B6',
    borderWidth: 8,
    borderRadius: 20,
    borderStyle: 'solid',
    decorations: [
      {
        emoji: '👑',
        positions: [
          { top: -22, left: '35%' as any, size: 40, rotate: '0deg' },
        ],
      },
      {
        emoji: '💎',
        positions: [
          { top: -12, left: -12, size: 24, rotate: '-15deg' },
          { top: -12, right: -12, size: 24, rotate: '15deg' },
          { bottom: -12, left: '45%' as any, size: 24, rotate: '0deg' },
        ],
      },
      {
        emoji: '🦄',
        positions: [
          { bottom: -18, left: -15, size: 32, rotate: '0deg' },
          { bottom: -18, right: -15, size: 32, rotate: '0deg' },
        ],
      },
      {
        emoji: '🌟',
        positions: [
          { top: '30%' as any, left: -16, size: 22, rotate: '0deg' },
          { top: '30%' as any, right: -16, size: 22, rotate: '0deg' },
          { top: '60%' as any, left: -16, size: 22, rotate: '0deg' },
          { top: '60%' as any, right: -16, size: 22, rotate: '0deg' },
        ],
      },
    ],
  },
  {
    id: 'space',
    name: 'Uzay',
    emoji: '🚀',
    borderColor: '#1A1A2E',
    borderWidth: 8,
    borderRadius: 20,
    borderStyle: 'solid',
    backgroundColor: '#16213E',
    decorations: [
      {
        emoji: '🚀',
        positions: [{ top: -20, left: '40%' as any, size: 36, rotate: '-30deg' }],
      },
      {
        emoji: '🌙',
        positions: [{ top: -15, right: -12, size: 28, rotate: '0deg' }],
      },
      {
        emoji: '⭐',
        positions: [
          { top: -12, left: -10, size: 22, rotate: '0deg' },
          { top: '20%' as any, left: -14, size: 20, rotate: '0deg' },
          { top: '50%' as any, right: -14, size: 20, rotate: '0deg' },
          { top: '80%' as any, left: -14, size: 20, rotate: '0deg' },
        ],
      },
      {
        emoji: '🪐',
        positions: [
          { bottom: -18, left: -12, size: 30, rotate: '0deg' },
        ],
      },
      {
        emoji: '👽',
        positions: [
          { bottom: -18, right: -12, size: 30, rotate: '0deg' },
        ],
      },
    ],
  },
  {
    id: 'ocean',
    name: 'Deniz',
    emoji: '🐬',
    borderColor: '#0077B6',
    borderWidth: 8,
    borderRadius: 20,
    borderStyle: 'solid',
    decorations: [
      {
        emoji: '🐬',
        positions: [{ top: -18, left: '40%' as any, size: 32, rotate: '0deg' }],
      },
      {
        emoji: '🐠',
        positions: [
          { top: -14, left: -12, size: 26, rotate: '0deg' },
          { bottom: -14, right: -12, size: 26, rotate: '0deg' },
        ],
      },
      {
        emoji: '🐙',
        positions: [
          { bottom: -18, left: -14, size: 30, rotate: '0deg' },
        ],
      },
      {
        emoji: '🦀',
        positions: [
          { bottom: -15, left: '40%' as any, size: 28, rotate: '0deg' },
        ],
      },
      {
        emoji: '🐚',
        positions: [
          { top: '30%' as any, left: -16, size: 24, rotate: '0deg' },
          { top: '60%' as any, right: -16, size: 24, rotate: '0deg' },
        ],
      },
      {
        emoji: '🌊',
        positions: [
          { top: '50%' as any, left: -16, size: 24, rotate: '0deg' },
          { top: '30%' as any, right: -16, size: 24, rotate: '0deg' },
        ],
      },
    ],
  },
];
