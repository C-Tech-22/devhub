import { useState, type ChangeEvent } from 'react';
import { Button } from '../components/Button';
import { useAppContext } from '../context/AppContext';

const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'devhub2026';

const emptyProjectForm = { title: '', description: '', category: 'Web Applications', status: 'Planned', tech: '', image: '' };
const emptyVideoForm = { title: '', description: '', category: 'React', thumbnail: '', videoUrl: '' };
const emptySkillForm = { name: '', level: 50, description: '' };
const emptyTimelineForm = { year: '2026', title: '', description: '' };
const emptyGalleryForm = { title: '', category: 'Workspace', description: '', image: '' };
const emptyBlogForm = { title: '', excerpt: '', category: 'Development tips', content: '' };

export function AdminPage() {
  const { projects, videos, blogPosts, skills, gallery, timeline, setProjects, setVideos, setBlogPosts, setSkills, setGallery, setTimeline } = useAppContext();

  const [projectForm, setProjectForm] = useState(emptyProjectForm);
  const [videoForm, setVideoForm] = useState(emptyVideoForm);
  const [skillForm, setSkillForm] = useState(emptySkillForm);
  const [timelineForm, setTimelineForm] = useState(emptyTimelineForm);
  const [galleryForm, setGalleryForm] = useState(emptyGalleryForm);
  const [blogForm, setBlogForm] = useState(emptyBlogForm);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('clevtech-admin-auth') === 'true';
  });
  const [error, setError] = useState('');

  const readFileAsDataUrl = async (file: File) => {
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Unable to read file'));
      reader.readAsDataURL(file);
    });
  };

  const handleProjectImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const imageUrl = await readFileAsDataUrl(file);
    setProjectForm((prev) => ({ ...prev, image: imageUrl }));
  };

  const handleGalleryImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const imageUrl = await readFileAsDataUrl(file);
    setGalleryForm((prev) => ({ ...prev, image: imageUrl }));
  };

  const addProject = () => {
    if (!projectForm.title.trim() || !projectForm.description.trim()) return;

    setProjects([
      ...projects,
      {
        id: Date.now(),
        title: projectForm.title.trim(),
        description: projectForm.description.trim(),
        category: projectForm.category,
        status: projectForm.status,
        tech: projectForm.tech.split(',').map((entry) => entry.trim()).filter(Boolean),
        image: projectForm.image || 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80',
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
      },
    ]);
    setProjectForm(emptyProjectForm);
  };

  const addVideo = () => {
    if (!videoForm.title.trim() || !videoForm.description.trim()) return;

    setVideos([
      ...videos,
      {
        id: Date.now(),
        title: videoForm.title.trim(),
        description: videoForm.description.trim(),
        category: videoForm.category,
        thumbnail: videoForm.thumbnail || 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
        videoUrl: videoForm.videoUrl,
        publishedAt: new Date().toISOString().slice(0, 10),
      },
    ]);
    setVideoForm(emptyVideoForm);
  };

  const addSkill = () => {
    if (!skillForm.name.trim()) return;
    setSkills([...skills, { id: Date.now(), name: skillForm.name.trim(), level: skillForm.level, description: skillForm.description.trim() }]);
    setSkillForm(emptySkillForm);
  };

  const addTimeline = () => {
    if (!timelineForm.title.trim() || !timelineForm.description.trim()) return;
    setTimeline([...timeline, { id: Date.now(), year: timelineForm.year, title: timelineForm.title.trim(), description: timelineForm.description.trim() }]);
    setTimelineForm(emptyTimelineForm);
  };

  const addGalleryImage = () => {
    if (!galleryForm.title.trim() || !galleryForm.description.trim()) return;
    setGallery([
      ...gallery,
      {
        id: Date.now(),
        title: galleryForm.title.trim(),
        category: galleryForm.category,
        image: galleryForm.image || 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
        description: galleryForm.description.trim(),
      },
    ]);
    setGalleryForm(emptyGalleryForm);
  };

  const addBlogPost = () => {
    if (!blogForm.title.trim() || !blogForm.excerpt.trim() || !blogForm.content.trim()) return;
    setBlogPosts([
      ...blogPosts,
      {
        id: Date.now(),
        title: blogForm.title.trim(),
        excerpt: blogForm.excerpt.trim(),
        category: blogForm.category,
        readTime: '3 min read',
        content: blogForm.content.trim(),
        slug: blogForm.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        featured: false,
      },
    ]);
    setBlogForm(emptyBlogForm);
  };

  const removeProject = (id: number) => setProjects(projects.filter((project) => project.id !== id));
  const removeVideo = (id: number) => setVideos(videos.filter((video) => video.id !== id));
  const removeBlog = (id: number) => setBlogPosts(blogPosts.filter((post) => post.id !== id));

  const handleLogin = () => {
    if (credentials.username === ADMIN_USERNAME && credentials.password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('clevtech-admin-auth', 'true');
      }
      setError('');
      return;
    }

    setError('Invalid credentials. Only the admin can access this dashboard.');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCredentials({ username: '', password: '' });
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('clevtech-admin-auth');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="page">
        <section className="card glass" style={{ maxWidth: '520px', margin: '2rem auto' }}>
          <h1 className="hero-title" style={{ fontSize: '2rem' }}>Admin Access</h1>
          <p className="muted">Please sign in to manage the ClevTech DevHub content.</p>
          <div className="admin-form" style={{ marginTop: '1rem' }}>
            <input
              placeholder="Username"
              value={credentials.username}
              onChange={(event) => setCredentials({ ...credentials, username: event.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              value={credentials.password}
              onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
            />
            {error ? <p className="muted" style={{ color: '#fda4af' }}>{error}</p> : null}
            <Button onClick={handleLogin}>Login</Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <h1 className="hero-title" style={{ fontSize: '2rem', margin: 0 }}>Admin Dashboard</h1>
        <button className="btn btn-secondary" onClick={handleLogout} type="button">Logout</button>
      </div>
      <p className="muted">Manage the content that powers your dev platform, from projects to tutorials and milestones.</p>
      <div className="stats-grid" style={{ marginTop: '1rem' }}>
        <div className="stats-card"><h2>{projects.length}</h2><p className="muted">Projects</p></div>
        <div className="stats-card"><h2>{videos.length}</h2><p className="muted">Videos</p></div>
        <div className="stats-card"><h2>{blogPosts.length}</h2><p className="muted">Blog Posts</p></div>
        <div className="stats-card"><h2>{gallery.length}</h2><p className="muted">Images</p></div>
      </div>
      <div className="admin-page-layout">
        <aside className="admin-sidebar glass">
          <h3 style={{ marginTop: 0 }}>Jump to</h3>
          <a className="admin-nav-link" href="#projects-section">Projects</a>
          <a className="admin-nav-link" href="#videos-section">Videos</a>
          <a className="admin-nav-link" href="#gallery-section">Gallery</a>
          <a className="admin-nav-link" href="#skills-section">Skills & Timeline</a>
          <a className="admin-nav-link" href="#blog-section">Blog Notes</a>
        </aside>
        <div className="admin-content-stack">
          <div className="grid-2">
            <section id="projects-section" className="card glass">
          <h2 className="section-title">Projects</h2>
          <div className="admin-form">
            <input placeholder="Title" value={projectForm.title} onChange={(event) => setProjectForm({ ...projectForm, title: event.target.value })} />
            <textarea placeholder="Description" value={projectForm.description} onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })} />
            <input placeholder="Category" value={projectForm.category} onChange={(event) => setProjectForm({ ...projectForm, category: event.target.value })} />
            <input placeholder="Status" value={projectForm.status} onChange={(event) => setProjectForm({ ...projectForm, status: event.target.value })} />
            <input placeholder="Tech (comma separated)" value={projectForm.tech} onChange={(event) => setProjectForm({ ...projectForm, tech: event.target.value })} />
            <input placeholder="Or paste an image URL" value={projectForm.image} onChange={(event) => setProjectForm({ ...projectForm, image: event.target.value })} />
            <input type="file" accept="image/*" onChange={handleProjectImageUpload} />
            <Button onClick={addProject}>Add Project</Button>
          </div>
          <div style={{ marginTop: '1rem' }}>
            {projects.map((project) => (
              <div key={project.id} className="timeline-card" style={{ marginBottom: '0.7rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{project.title}</span>
                <button className="btn btn-secondary" onClick={() => removeProject(project.id)} type="button">Delete</button>
              </div>
            ))}
          </div>
        </section>
        <section id="videos-section" className="card glass">
          <h2 className="section-title">Videos</h2>
          <div className="admin-form">
            <input placeholder="Title" value={videoForm.title} onChange={(event) => setVideoForm({ ...videoForm, title: event.target.value })} />
            <textarea placeholder="Description" value={videoForm.description} onChange={(event) => setVideoForm({ ...videoForm, description: event.target.value })} />
            <input placeholder="Category" value={videoForm.category} onChange={(event) => setVideoForm({ ...videoForm, category: event.target.value })} />
            <input placeholder="Thumbnail URL" value={videoForm.thumbnail} onChange={(event) => setVideoForm({ ...videoForm, thumbnail: event.target.value })} />
            <input placeholder="YouTube URL" value={videoForm.videoUrl} onChange={(event) => setVideoForm({ ...videoForm, videoUrl: event.target.value })} />
            <Button onClick={addVideo}>Add Video</Button>
          </div>
          <div style={{ marginTop: '1rem' }}>
            {videos.map((video) => (
              <div key={video.id} className="timeline-card" style={{ marginBottom: '0.7rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{video.title}</span>
                <button className="btn btn-secondary" onClick={() => removeVideo(video.id)} type="button">Delete</button>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="grid-2" style={{ marginTop: '1rem' }}>
        <section id="gallery-section" className="card glass">
          <h2 className="section-title">Gallery</h2>
          <div className="admin-form">
            <input placeholder="Title" value={galleryForm.title} onChange={(event) => setGalleryForm({ ...galleryForm, title: event.target.value })} />
            <input placeholder="Category" value={galleryForm.category} onChange={(event) => setGalleryForm({ ...galleryForm, category: event.target.value })} />
            <textarea placeholder="Description" value={galleryForm.description} onChange={(event) => setGalleryForm({ ...galleryForm, description: event.target.value })} />
            <input placeholder="Or paste an image URL" value={galleryForm.image} onChange={(event) => setGalleryForm({ ...galleryForm, image: event.target.value })} />
            <input type="file" accept="image/*" onChange={handleGalleryImageUpload} />
            <Button onClick={addGalleryImage}>Upload Image</Button>
          </div>
          <div style={{ marginTop: '1rem' }}>
            {gallery.map((item) => (
              <div key={item.id} className="timeline-card" style={{ marginBottom: '0.7rem' }}>{item.title}</div>
            ))}
          </div>
        </section>
        <section id="skills-section" className="card glass">
          <h2 className="section-title">Skills & Timeline</h2>
          <div className="admin-form">
            <input placeholder="Skill name" value={skillForm.name} onChange={(event) => setSkillForm({ ...skillForm, name: event.target.value })} />
            <input type="number" placeholder="Level" value={skillForm.level} onChange={(event) => setSkillForm({ ...skillForm, level: Number(event.target.value) })} />
            <input placeholder="Description" value={skillForm.description} onChange={(event) => setSkillForm({ ...skillForm, description: event.target.value })} />
            <Button onClick={addSkill}>Update Skill</Button>
          </div>
          <div className="admin-form" style={{ marginTop: '1rem' }}>
            <input placeholder="Year" value={timelineForm.year} onChange={(event) => setTimelineForm({ ...timelineForm, year: event.target.value })} />
            <input placeholder="Title" value={timelineForm.title} onChange={(event) => setTimelineForm({ ...timelineForm, title: event.target.value })} />
            <textarea placeholder="Description" value={timelineForm.description} onChange={(event) => setTimelineForm({ ...timelineForm, description: event.target.value })} />
            <Button onClick={addTimeline}>Add Timeline</Button>
          </div>
        </section>
      </div>
      <section id="blog-section" className="card glass" style={{ marginTop: '1rem' }}>
        <h2 className="section-title">Blog Notes</h2>
        <div className="admin-form" style={{ marginBottom: '1rem' }}>
          <input placeholder="Title" value={blogForm.title} onChange={(event) => setBlogForm({ ...blogForm, title: event.target.value })} />
          <input placeholder="Excerpt" value={blogForm.excerpt} onChange={(event) => setBlogForm({ ...blogForm, excerpt: event.target.value })} />
          <input placeholder="Category" value={blogForm.category} onChange={(event) => setBlogForm({ ...blogForm, category: event.target.value })} />
          <textarea placeholder="Content" rows={4} value={blogForm.content} onChange={(event) => setBlogForm({ ...blogForm, content: event.target.value })} />
          <Button onClick={addBlogPost}>Add Blog Post</Button>
        </div>
        <div style={{ marginTop: '1rem' }}>
          {blogPosts.map((post) => (
            <div key={post.id} className="timeline-card" style={{ marginBottom: '0.7rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>{post.title}</span>
              <button className="btn btn-secondary" onClick={() => removeBlog(post.id)} type="button">Delete</button>
            </div>
          ))}
        </div>
      </section>
        </div>
      </div>
    </div>
  );
}
