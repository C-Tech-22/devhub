import type { GalleryItem } from '../types';

export const initialGallery: GalleryItem[] = [
  {
    id: 1,
    title: 'UI Concept',
    category: 'UI Designs',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    description: 'Design exploration for a modern developer dashboard.',
  },
  {
    id: 2,
    title: 'Workspace Snapshot',
    category: 'Workspace',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    description: 'A look at the setup that powers my daily workflow.',
  },
  {
    id: 3,
    title: 'Certificate',
    category: 'Certificates',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    description: 'Completed coursework and milestone recognition.',
  },
];
