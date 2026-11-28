export default function Logo({ size = 'md' }) {
  return (
    <span className={`logo logo--${size}`} aria-label="Lumi">
      <svg className="logo__face" viewBox="0 0 32 28" aria-hidden="true">
        <rect x="2" y="2" width="28" height="24" rx="8" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="11.5" cy="12.5" r="2.4" fill="currentColor" />
        <circle cx="20.5" cy="12.5" r="2.4" fill="currentColor" />
        <path d="M12.5 17.5 Q16 20.5 19.5 17.5" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
      lumi
    </span>
  );
}
