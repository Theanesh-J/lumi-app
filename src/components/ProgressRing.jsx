/** Chunky outlined countdown ring in the Lumi comic style. */
export default function ProgressRing({ progress, size = 264, children }) {
  const stroke = 18;
  const r = (size - stroke) / 2 - 8;
  const c = 2 * Math.PI * r;
  const mid = size / 2;
  const p = Math.min(1, Math.max(0, progress));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={mid + 4} cy={mid + 5} r={r + stroke / 2 + 2} fill="var(--ink)" />
        <circle cx={mid} cy={mid} r={r + stroke / 2 + 2} fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
        <circle cx={mid} cy={mid} r={r} fill="none" stroke="var(--cream-deep)" strokeWidth={stroke} />
        <circle
          className="ring__fill"
          cx={mid}
          cy={mid}
          r={r}
          fill="none"
          stroke="var(--amber)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - p)}
          transform={`rotate(-90 ${mid} ${mid})`}
        />
        <circle cx={mid} cy={mid} r={r - stroke / 2 - 1} fill="none" stroke="var(--ink)" strokeWidth="2.5" />
      </svg>
      <div className="ring__content">{children}</div>
    </div>
  );
}
