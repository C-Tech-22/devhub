import type { TimelineItemData } from '../types';

export function TimelineItem({ item }: { item: TimelineItemData }) {
  return (
    <article className="timeline-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
        <h3>{item.title}</h3>
        <span className="chip">{item.year}</span>
      </div>
      <p className="muted">{item.description}</p>
    </article>
  );
}
