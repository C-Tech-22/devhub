export function DashboardCard({ title, value, subtitle }: { title: string; value: string; subtitle: string }) {
  return (
    <article className="stats-card">
      <p className="muted">{title}</p>
      <h2>{value}</h2>
      <p className="muted">{subtitle}</p>
    </article>
  );
}
