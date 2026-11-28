/** Four-point sparkle used across the Lumi site. */
export function Sparkle({ size = 24, className = '', filled = true }) {
  return (
    <svg className={`sparkle ${className}`.trim()} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 1.5C12.9 8.4 15.6 11.1 22.5 12C15.6 12.9 12.9 15.6 12 22.5C11.1 15.6 8.4 12.9 1.5 12C8.4 11.1 11.1 8.4 12 1.5Z"
        fill={filled ? 'var(--amber)' : 'none'}
        stroke="var(--ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Spiky "Ping!" style sticker. */
export function Starburst({ children, size = 96, color = 'var(--pink)', className = '', rotate = -12 }) {
  const spikes = 16;
  const pts = [];
  for (let i = 0; i < spikes * 2; i += 1) {
    const r = i % 2 === 0 ? 48 : 40;
    const a = (Math.PI * i) / spikes;
    pts.push(`${(50 + r * Math.sin(a)).toFixed(1)},${(50 - r * Math.cos(a)).toFixed(1)}`);
  }
  return (
    <span className={`starburst ${className}`.trim()} style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <polygon points={pts.join(' ')} transform="translate(3 4)" fill="var(--ink)" />
        <polygon points={pts.join(' ')} fill={color} stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <span className="starburst__text">{children}</span>
    </span>
  );
}

/** "01  HOW IT WORKS" section label. */
export function SectionLabel({ num, children }) {
  return (
    <p className="section-label">
      {num && <span className="section-label__num">{num}</span>}
      {children}
    </p>
  );
}

/** Tilted outlined badge: "✦ LUMI · SHIPS FEBRUARY 2027" */
export function Badge({ children, className = '' }) {
  return (
    <span className={`badge ${className}`.trim()}>
      <Sparkle size={18} />
      {children}
    </span>
  );
}
