import { VideoCard } from '../components/VideoCard';
import { useAppContext } from '../context/AppContext';

export function VideosPage() {
  const { videos } = useAppContext();
  return (
    <div className="page">
      <h1 className="hero-title" style={{ fontSize: '2rem' }}>Video Library</h1>
      <p className="muted">Tutorials and walkthroughs that support every step of the learning journey.</p>
      <div className="card-grid" style={{ marginTop: '1rem' }}>
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
