import { Route, Routes } from 'react-router-dom';
import { AboutPage } from '../pages/AboutPage.tsx';
import { AdminPage } from '../pages/AdminPage.tsx';
import { BlogPage } from '../pages/BlogPage.tsx';
import { BlogPostPage } from '../pages/BlogPostPage.tsx';
import { DashboardPage } from '../pages/DashboardPage.tsx';
import { GalleryPage } from '../pages/GalleryPage.tsx';
import { HomePage } from '../pages/HomePage.tsx';
import { ProjectsPage } from '../pages/ProjectsPage.tsx';
import { TimelinePage } from '../pages/TimelinePage.tsx';
import { VideosPage } from '../pages/VideosPage.tsx';
{/* <pages />
<VideosPage className=""></VideosPage>'; */}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/videos" element={<VideosPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/timeline" element={<TimelinePage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  );
}
