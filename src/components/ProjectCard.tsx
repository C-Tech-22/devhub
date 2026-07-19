import type { Project } from '../types';
import { Button } from './Button';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" id="Projects">
      <img className="project-image" src={project.image} alt={project.title} />
      <div style={{ marginTop: '0.85rem' }}>
        <div className="row" style={{ marginBottom: '0.5rem' }}>
          <span className="chip">{project.category}</span>
          <span className="chip">{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="muted" style={{ fontSize: '0.95rem' }}>{project.description}</p>
        <div style={{ margin: '0.7rem 0' }}>
          {project.tech.map((tech) => (
            <span className="chip" key={tech}>{tech}</span>
          ))}
        </div>
        <div className="row">
          <Button href={project.liveUrl}>Live Demo</Button>
          <Button variant="secondary" href={project.githubUrl}>GitHub</Button>
        </div>
      </div>
    </article>
  );
}
