import type { Project } from '../types';

export const initialProjects: Project[] = [
  {
    id: 1,
    title: 'ClevJourney Dashboard',
    description: 'A polished developer workspace with focus modes, progress analytics, and project tracking.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    category: 'Web Applications',
    status: 'Completed',
    tech: ['React', 'TypeScript', 'CSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 2,
    title: 'Pixel Studio UI',
    description: 'A modern UI design system for a creative SaaS product with deep visual polish.',
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
    category: 'UI Designs',
    status: 'In Progress',
    tech: ['Figma', 'React', 'Motion'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 3,
    title: 'Realtime Notes Hub',
    description: 'A full-stack note application with authentication, editing, and quick journaling flows.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    category: 'Full Stack Projects',
    status: 'Beta',
    tech: ['Node.js', 'MongoDB', 'React'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
];
