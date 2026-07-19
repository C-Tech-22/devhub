export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div style={{ marginBottom: '0.7rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="progress-track">
        <div className="progress-bar" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
