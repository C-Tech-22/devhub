import type { Video } from '../types';
import { Button } from './Button';

export function VideoCard({ video }: { video: Video }) {
  return (
    <article className="video-card">
      <img className="video-thumb" src={video.thumbnail} alt={video.title} />
      <div style={{ marginTop: '0.8rem' }}>
        <div className="chip">{video.category}</div>
        <h3>{video.title}</h3>
        <p className="muted" style={{ fontSize: '0.95rem', marginBottom: '0.7rem' }}>{video.description}</p>
        <p className="muted" style={{ fontSize: '0.86rem' }}>Published {video.publishedAt}</p>
        <div style={{ marginTop: '0.8rem' }}>
          <Button href={video.videoUrl}>Watch on YouTube</Button>
        </div>
      </div>
    </article>
  );
}
