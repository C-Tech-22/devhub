import { motion } from 'framer-motion';
import { Hero } from '../components/Hero';
import { ProjectCard } from '../components/ProjectCard';
import { VideoCard } from '../components/VideoCard';
import { useAppContext } from '../context/AppContext';

export function HomePage() {
  const { projects, videos, skills, gallery } = useAppContext();
  const latestProject = projects[0];
  const latestGallery = gallery[0];

  return (
    <div className="page">
      <Hero />
      <div style={{ marginTop: '1.5rem' }}>
        <h2 className="section-title">Featured Projects</h2>
        <div className="card-grid">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
      <section className="card glass" style={{ marginTop: '1.5rem' }}>
        <h2 className="section-title">Latest Uploads</h2>
        <p className="muted">Your newest project and gallery items are reflected here as soon as you add them.</p>
        <div className="card-grid" style={{ marginTop: '1rem' }}>
          {latestProject ? (
            <article className="project-card">
              <img className="project-image" src={latestProject.image} alt={latestProject.title} />
              <h3>{latestProject.title}</h3>
              <p className="muted">{latestProject.description}</p>
            </article>
          ) : null}
          {latestGallery ? (
            <article className="gallery-card">
              <img className="gallery-image" src={latestGallery.image} alt={latestGallery.title} />
              <h3>{latestGallery.title}</h3>
              <p className="muted">{latestGallery.description}</p>
            </article>
          ) : null}
        </div>
      </section>
      <div style={{ marginTop: '1.5rem' }} className="grid-2">
        <section className="card glass">
          <h2 className="section-title">Learning Journey</h2>
          <p className="muted">I’m building a strong foundation in modern web technologies while sharpening product thinking, UI craft, and problem-solving discipline.</p>
          <div className="skills-grid" style={{ marginTop: '1rem' }}>
            {skills.slice(0, 4).map((skill) => (
              <div className="skill-card" key={skill.id}>
                <h3>{skill.name}</h3>
                <p className="muted">{skill.level}%</p>
              </div>
            ))}
          </div>
        </section>
        <section className="card glass">
          <h2 className="section-title">Latest Tutorials</h2>
          <div className="grid">
            {videos.slice(0, 2).map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      </div>
      <section id="contact" className="card glass" style={{ marginTop: '1.5rem' }}>
        <motion.h2 className="section-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Let’s build something meaningful
        </motion.h2>
        <p className="muted">If you want to collaborate, share feedback, or discuss your own learning journey, feel free to reach out.</p>
      </section>
    </div>
  );
}
