export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  status: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
};

export type Video = {
  id: number;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  publishedAt: string;
};

export type Skill = {
  id: number;
  name: string;
  level: number;
  description: string;
};

export type TimelineItemData = {
  id: number;
  year: string;
  title: string;
  description: string;
};

export type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  content: string;
  slug: string;
  featured: boolean;
};

export type GalleryItem = {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
};

export type DevHubState = {
  projects: Project[];
  videos: Video[];
  skills: Skill[];
  timeline: TimelineItemData[];
  blogPosts: BlogPost[];
  gallery: GalleryItem[];
};
