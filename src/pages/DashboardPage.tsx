import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { DashboardCard } from '../components/DashboardCard';
import { ProgressBar } from '../components/ProgressBar';
import { useAppContext } from '../context/AppContext';

const colors = ['#4f46e5', '#8b5cf6', '#22c55e', '#f59e0b', '#ec4899'];

export function DashboardPage() {
  const { projects, videos, blogPosts, skills, gallery } = useAppContext();

  const chartData = skills.map((skill) => ({ name: skill.name, progress: skill.level }));
  const pieData = [
    { name: 'Projects', value: projects.length },
    { name: 'Videos', value: videos.length },
    { name: 'Blog', value: blogPosts.length },
    { name: 'Gallery', value: gallery.length },
  ];

  const latestProject = projects[0];
  const latestGallery = gallery[0];

  return (
    <div className="page">
      <h1 className="hero-title" style={{ fontSize: '2rem' }}>Learning Dashboard</h1>
      <p className="muted">Private progress tracking with visual milestones, progress bars, and a clean overview of your growth.</p>
      <div className="stats-grid" style={{ marginTop: '1rem' }}>
        <DashboardCard title="Project Count" value={`${projects.length}`} subtitle="Live builds and experiments" />
        <DashboardCard title="Video Count" value={`${videos.length}`} subtitle="Tutorials and walkthroughs" />
        <DashboardCard title="Blog Posts" value={`${blogPosts.length}`} subtitle="Notes and breakdowns" />
        <DashboardCard title="Gallery Items" value={`${gallery.length}`} subtitle="Creative references" />
      </div>
      <div className="grid-2">
        <section className="card glass">
          <h2 className="section-title">Skill Progress</h2>
          {skills.map((skill) => (
            <ProgressBar key={skill.id} value={skill.level} label={skill.name} />
          ))}
        </section>
        <section className="card glass">
          <h2 className="section-title">Growth Overview</h2>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#cbd5e1" />
                <YAxis stroke="#cbd5e1" />
                <Tooltip />
                <Bar dataKey="progress" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
      <section className="card glass" style={{ marginTop: '1rem' }}>
        <h2 className="section-title">Latest Additions</h2>
        <div className="card-grid">
          {latestProject ? (
            <article className="project-card">
              <img className="project-image" src={latestProject.image} alt={latestProject.title} />
              <h3>{latestProject.title}</h3>
              <p className="muted">Newest project entry</p>
            </article>
          ) : null}
          {latestGallery ? (
            <article className="gallery-card">
              <img className="gallery-image" src={latestGallery.image} alt={latestGallery.title} />
              <h3>{latestGallery.title}</h3>
              <p className="muted">Newest gallery upload</p>
            </article>
          ) : null}
        </div>
      </section>
      <section className="card glass" style={{ marginTop: '1rem' }}>
        <h2 className="section-title">Achievement Snapshot</h2>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90} innerRadius={50}>
                {pieData.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
