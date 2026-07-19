import type { BlogPost } from '../types';

export const initialBlogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Building a Better React Workflow',
    excerpt: 'A practical guide to structuring reusable components and keeping interfaces clear.',
    category: 'React lessons',
    readTime: '4 min read',
    content: 'React shines when you create small, focused components and keep the state flowing in predictable ways. Start by splitting layouts into reusable fragments, naming props clearly, and thinking about UI responsibilities before you add complexity.',
    slug: 'building-a-better-react-workflow',
    featured: true,
  },
  {
    id: 2,
    title: 'How I Solved a Sticky CSS Layout Bug',
    excerpt: 'A quick walkthrough of a responsive issue and the simple fix behind it.',
    category: 'Problems solved',
    readTime: '3 min read',
    content: 'The issue turned out to be a flex container with an unexpected min-height on a child element. Once the layout was simplified and the width constraints were made explicit, the bug disappeared.',
    slug: 'sticky-css-layout-bug',
    featured: false,
  },
  {
    id: 3,
    title: 'What I Learned Building My First Dashboard',
    excerpt: 'Lessons on pacing, feedback, and keeping visuals aligned with the product goal.',
    category: 'Project breakdowns',
    readTime: '5 min read',
    content: 'A dashboard becomes a strong portfolio piece when the interactions feel intentional. I learned that utility-first styling, consistent spacing, and thoughtful motion can carry the experience.',
    slug: 'first-dashboard',
    featured: true,
  },
];
