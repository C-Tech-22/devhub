import { useState } from 'react';
import { Button } from '../components/Button';
import { TimelineItem } from '../components/TimelineItem';
import { useAppContext } from '../context/AppContext';

export function TimelinePage() {
  const { timeline, setTimeline } = useAppContext();
  const [year, setYear] = useState('2026');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const addMilestone = () => {
    if (!title.trim() || !description.trim()) return;
    setTimeline([
      ...timeline,
      { id: Date.now(), year, title, description },
    ]);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="page">
      <h1 className="hero-title" style={{ fontSize: '2rem' }}>Developer Growth Timeline</h1>
      <p className="muted">Capture the milestones that shape your path and preserve your learning story.</p>
      <div className="grid-2" style={{ marginTop: '1rem' }}>
        <section className="card glass">
          <h2 className="section-title">Milestones</h2>
          <div className="timeline-list">
            {timeline.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
          </div>
        </section>
        <section className="card glass">
          <h2 className="section-title">Add a New Milestone</h2>
          <div className="admin-form">
            <input value={year} onChange={(event) => setYear(event.target.value)} placeholder="Year" />
            <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Milestone title" />
            <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Milestone description" rows={4} />
            <Button onClick={addMilestone}>Add Milestone</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
