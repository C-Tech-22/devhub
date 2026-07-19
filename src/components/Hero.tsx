import { motion } from 'framer-motion';
import { Button } from './Button';
// import "./ProjectCard";

export function Hero() {
  return (
    <section className="hero-panel glass">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <div className="hero-badge">Developer • Creator • Lifelong Learner</div>
        <h1 className="hero-title">Building, Learning, and Sharing My Journey in Web Development.</h1>
        <p className="hero-copy">
          I document projects, tutorials, practical lessons, and growth milestones in one modern platform built to inspire consistent improvement.
        </p>
        <div className="hero-actions">
          <a href="projects"><Button >Explore Projects</Button></a>
          <Button variant="secondary" href="#contact">Contact Me</Button>
        </div>
        <div className="row">
          <span className="chip">React</span>
          <span className="chip">TypeScript</span>
          <span className="chip">UI Systems</span>
          <span className="chip">Learning Dashboard</span>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }} className="hero-card">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
          alt="Developer workspace"
          style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '20px' }}
        />
        <div style={{ marginTop: '1rem' }}>
          <h3 style={{ marginBottom: '0.3rem' }}>Current Focus</h3>
          <p className="muted">React 19, animated interfaces, and scalable product thinking.</p>
        </div>
      </motion.div>
    </section>
  );
}
