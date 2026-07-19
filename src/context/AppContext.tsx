import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialBlogPosts } from '../data/blog';
import { initialGallery } from '../data/gallery';
import { initialProjects } from '../data/projects';
import { initialSkills } from '../data/skills';
import { initialTimeline } from '../data/timeline';
import { initialVideos } from '../data/videos';
import type { BlogPost, DevHubState, GalleryItem, Project, Skill, TimelineItemData, Video } from '../types';

type AppContextValue = DevHubState & {
  setProjects: (projects: Project[]) => void;
  setVideos: (videos: Video[]) => void;
  setSkills: (skills: Skill[]) => void;
  setTimeline: (timeline: TimelineItemData[]) => void;
  setBlogPosts: (posts: BlogPost[]) => void;
  setGallery: (gallery: GalleryItem[]) => void;
};

const defaultValue: DevHubState = {
  projects: initialProjects,
  videos: initialVideos,
  skills: initialSkills,
  timeline: initialTimeline,
  blogPosts: initialBlogPosts,
  gallery: initialGallery,
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

function loadState() {
  if (typeof window === 'undefined') return defaultValue;
  const raw = window.localStorage.getItem('clevtech-devhub-state');
  if (!raw) return defaultValue;
  try {
    return JSON.parse(raw) as DevHubState;
  } catch {
    return defaultValue;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DevHubState>(() => loadState());

  useEffect(() => {
    window.localStorage.setItem('clevtech-devhub-state', JSON.stringify(state));
  }, [state]);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      setProjects: (projects) => setState((prev) => ({ ...prev, projects })),
      setVideos: (videos) => setState((prev) => ({ ...prev, videos })),
      setSkills: (skills) => setState((prev) => ({ ...prev, skills })),
      setTimeline: (timeline) => setState((prev) => ({ ...prev, timeline })),
      setBlogPosts: (blogPosts) => setState((prev) => ({ ...prev, blogPosts })),
      setGallery: (gallery) => setState((prev) => ({ ...prev, gallery })),
    }),
    [state],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used inside AppProvider');
  return context;
}
