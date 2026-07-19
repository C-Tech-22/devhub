import type { Video } from '../types';

export const initialVideos: Video[] = [
  {
    id: 1,
    title: 'Mastering Modern React Layouts',
    description: 'Learn how to build better component structures and responsive dashboards in React.',
    category: 'React',
    thumbnail: 'https://img.youtube.com/vi/2p8I8l6nD0s/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=2p8I8l6nD0s',
    publishedAt: '2025-06-10',
  },
  {
    id: 2,
    title: 'CSS Motion Patterns for Interfaces',
    description: 'Discover subtle transitions and polished hover states that bring interfaces alive.',
    category: 'CSS Tutorials',
    thumbnail: 'https://img.youtube.com/vi/1Rs2ND1ryY4/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=1Rs2ND1ryY4',
    publishedAt: '2025-04-22',
  },
  {
    id: 3,
    title: 'JavaScript Data Structures in Practice',
    description: 'Break down arrays, objects, and algorithms with practical examples.',
    category: 'JavaScript',
    thumbnail: 'https://img.youtube.com/vi/8aGhZQkoFbQ/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=8aGhZQkoFbQ',
    publishedAt: '2025-02-12',
  },
];
