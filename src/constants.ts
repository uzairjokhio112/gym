/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Collection } from './types';

export const COLORS = {
  charcoal: '#0A0A0A',
  surface: '#121212',
  gold: '#EAB308',
  cyan: '#00D1FF',
  white: '#FFFFFF',
  gray: '#8E9299',
};

export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: 'c1',
    name: 'Olympus Peak',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
    description: 'Ultra-compression gear for peak performance.',
  },
  {
    id: 'c2',
    name: 'Neon Velocity',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop',
    description: 'High-visibility training apparel with modern cyan highlights.',
  },
  {
    id: 'c3',
    name: 'Stealth Elite',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a12?q=80&w=1974&auto=format&fit=crop',
    description: 'Understated luxury in triple-black matte finishes.',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Apex Muscle-Fit Compression',
    price: 85,
    category: 'Tops',
    images: [
      'https://images.unsplash.com/photo-1620188467120-0498a44b9351?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1581009146145-b5ef03a94e7e?q=80&w=2070&auto=format&fit=crop',
    ],
    description: 'Engineered for maximum muscle definition and support using our proprietary Apollo-Stretch tech.',
    sizes: ['S', 'M', 'L', 'XL'],
    fits: 'Muscle-Fit: Tapered waist, broad shoulders.',
    highlights: ['4-Way Stretch', 'Moisture Wicking', 'Apollo Gold Accents'],
    isNew: true,
  },
  {
    id: 'p2',
    name: 'Vanguard Training Shorts',
    price: 65,
    category: 'Bottoms',
    images: [
      'https://images.unsplash.com/photo-1591117207239-788cd82344b4?q=80&w=1974&auto=format&fit=crop',
    ],
    description: 'Lightweight, durable, and designed for heavy squat sessions. Features an integrated inner liner.',
    sizes: ['M', 'L', 'XL'],
    fits: 'Standard Athletic: 5-inch inseam.',
    highlights: ['Zip Pockets', 'Anti-Chafe Liner', 'Breathable Mesh'],
  },
  {
    id: 'p3',
    name: 'Zenith Performance Hoodie',
    price: 120,
    category: 'Outerwear',
    images: [
      'https://images.unsplash.com/photo-1556813820-673094fbad82?q=80&w=1974&auto=format&fit=crop',
    ],
    description: 'The ultimate warm-up layer. Heavyweight cotton blend with a futuristic scuba hood.',
    sizes: ['S', 'M', 'L', 'XL'],
    fits: 'Relaxed Fit: Dropped shoulders.',
    highlights: ['Hidden Stash Pocket', 'Thumbhole Cuffs', 'Neon Cyan Branding'],
    isNew: true,
  },
  {
    id: 'p4',
    name: 'Titan Cargo Joogers',
    price: 95,
    category: 'Bottoms',
    images: [
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
    ],
    description: 'From the gym to the street. Tapered joggers with tactical cargo pockets.',
    sizes: ['S', 'M', 'L'],
    fits: 'Slim Taper: Cuff ankles.',
    highlights: ['Reinforced Knees', 'D-Ring Attachment', 'Water Repellent'],
  },
];
