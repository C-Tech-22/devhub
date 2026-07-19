import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { useAppContext } from '../context/AppContext';

const categories = ['All', 'Web Applications', 'React Projects', 'UI Designs', 'Full Stack Projects', 'Experiments'];

export function ProjectsPage() {
  const { projects } = useAppContext();
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <div className="page">
      <h1 className="hero-title" style={{ fontSize: '2rem' }}>Project Showcase</h1>
      <p className="muted">A curated look at recent builds, experiments, and UI concept work.</p>
      <div className="filter-bar" style={{ marginTop: '1rem' }}>
        {categories.map((category) => (
          <button key={category} className={`filter-chip ${activeCategory === category ? 'active' : ''}`} onClick={() => setActiveCategory(category)} type="button">
            {category}
          </button>
        ))}
      </div>
      <div className="card-grid" style={{ marginTop: '1rem' }}>
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
