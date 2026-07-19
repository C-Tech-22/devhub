import { motion } from 'framer-motion';
import { TimelineItem } from '../components/TimelineItem';
import { useAppContext } from '../context/AppContext';

export function AboutPage() {
  const { timeline, skills } = useAppContext();
  return (
    <div className="page">
      <section className="hero-panel glass">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="hero-badge">Developer Story</div>
          <h1 className="hero-title">A focused builder exploring the modern web one milestone at a time.</h1>
          <p className="hero-copy">
            My path has been shaped by curiosity, hands-on practice, and a commitment to turning ideas into polished user experiences. I am steadily growing from a self-taught learner into a dependable frontend developer.
          </p>
        </motion.div>
        <div className="hero-card">
          <h3>Education & Goals</h3>
          <p className="muted">Continuing learning through practical projects, tutorials, and real product design.</p>
          <ul className="muted">
            <li>Build strong frontend foundations</li>
            <li>Create high-quality portfolio work</li>
            <li>Grow into a full-stack product builder</li>
          </ul>
        </div>
      </section>
      <div className="grid-2" style={{ marginTop: '1.4rem' }}>
        <section className="card glass">
          <h2 className="section-title">Technologies I’m Learning</h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.id}>
                <h3>{skill.name}</h3>
                <p className="muted">{skill.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="card glass">
          <h2 className="section-title">Experience Timeline</h2>
          <div className="timeline-list">
            {timeline.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
