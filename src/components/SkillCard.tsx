import type { Skill } from '../types';

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <article className="skill-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>{skill.name}</h3>
        <strong>{skill.level}%</strong>
      </div>
      <p className="muted" style={{ fontSize: '0.95rem' }}>{skill.description}</p>
      <div className="progress-track">
        <div className="progress-bar" style={{ width: `${skill.level}%` }} />
      </div>
    </article>
  );
}
