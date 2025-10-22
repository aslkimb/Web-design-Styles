import { StyleGroup } from './types';

export const DESIGN_STYLE_GROUPS: StyleGroup[] = [
  {
    name: 'Foundational UI',
    styles: [
      { name: 'Skeuomorphism', path: '/skeuomorphism' },
      { name: 'Flat', path: '/flat' },
      { name: 'Material', path: '/material' },
      { name: 'Neomorphism', path: '/neomorphism' },
      { name: 'Glassmorphism', path: '/glassmorphism' },
      { name: 'Claymorphism', path: '/claymorphism' },
    ],
  },
  {
    name: 'Expressive & Modern',
    styles: [
      { name: 'Aurora', path: '/aurora' },
      { name: 'Liquid/Blob', path: '/liquid-blob' },
      // Fix: Corrected typo in property name from `name::` to `name:`.
      { name: 'Maximalism', path: '/maximalism' },
      { name: 'Collage', path: '/collage' },
      { name: 'Y2K', path: '/y2k' },
      { name: 'Pop Art', path: '/pop-art' },
      { name: 'Psychedelic', path: '/psychedelic' },
    ],
  },
  {
    name: 'Structured & Minimalist',
    styles: [
      { name: 'Bauhaus', path: '/bauhaus' },
      { name: 'Swiss Style', path: '/swiss-style' },
      { name: 'Mid-Century', path: '/mid-century-modern' },
      { name: '50s/60s Modern', path: '/50s-60s-modern' },
      { name: 'Editorial', path: '/editorial' },
      { name: 'Brutalism', path: '/brutalism' },
    ],
  },
  {
    name: 'Alternative & Retro',
    styles: [
      { name: 'Neo-Brutalism', path: '/neo-brutalism' },
      { name: 'Anti-Design', path: '/anti-design' },
      { name: 'Grunge', path: '/grunge' },
      { name: 'Pixel Art', path: '/pixel-art' },
      { name: 'Cyberpunk', path: '/cyberpunk' },
      { name: 'Postmodernism', path: '/postmodernism' },
    ],
  },
  {
    name: 'Historic & Ornate',
    styles: [
      { name: 'Art Nouveau', path: '/art-nouveau' },
      { name: 'Art Deco', path: '/art-deco' },
    ],
  },
];
