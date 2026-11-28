/**
 * Flat illustration of the Lumi device, drawn in the site's comic style.
 * Swap for official product art if preferred (keep the same props).
 * mood: 'smile' | 'happy'   glow: ring lit up (focus session)
 */
export default function Mascot({ size = 160, mood = 'smile', glow = false, className = '' }) {
  const ink = 'var(--ink)';
  return (
    <svg
      className={`mascot ${className}`.trim()}
      width={size}
      height={size * 1.2}
      viewBox="0 0 200 240"
      role="img"
      aria-label="Lumi"
    >
      {/* loop */}
      <circle cx="100" cy="24" r="12" fill="none" stroke={ink} strokeWidth="5" />
      <circle cx="100" cy="24" r="12" fill="none" stroke="var(--device)" strokeWidth="2" />
      {/* arms */}
      <ellipse cx="38" cy="132" rx="16" ry="30" transform="rotate(18 38 132)" fill="var(--device)" stroke={ink} strokeWidth="4" />
      <ellipse cx="162" cy="132" rx="16" ry="30" transform="rotate(-18 162 132)" fill="var(--device)" stroke={ink} strokeWidth="4" />
      {/* feet */}
      <ellipse cx="74" cy="214" rx="24" ry="14" fill="var(--device-shade)" stroke={ink} strokeWidth="4" />
      <ellipse cx="126" cy="214" rx="24" ry="14" fill="var(--device-shade)" stroke={ink} strokeWidth="4" />
      {/* body */}
      <rect x="40" y="36" width="120" height="176" rx="58" fill="var(--device)" stroke={ink} strokeWidth="4.5" />
      <path d="M58 92 Q60 54 100 50" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="6" strokeLinecap="round" />
      {/* screen */}
      <rect x="56" y="68" width="88" height="66" rx="22" fill={ink} />
      <rect x="63" y="75" width="74" height="52" rx="16" fill="var(--screen)" />
      <path d="M70 84 Q72 79 80 78" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".8" />
      {mood === 'happy' ? (
        <>
          <path d="M79 99 Q86 90 93 99" stroke={ink} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M107 99 Q114 90 121 99" stroke={ink} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="86" cy="97" r="7" fill={ink} />
          <circle cx="114" cy="97" r="7" fill={ink} />
          <circle cx="88.5" cy="94.5" r="2.2" fill="#fff" />
          <circle cx="116.5" cy="94.5" r="2.2" fill="#fff" />
        </>
      )}
      <path d="M93 108 Q100 116 107 108" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="74" cy="110" rx="6" ry="4" fill="var(--pink)" opacity=".45" />
      <ellipse cx="126" cy="110" rx="6" ry="4" fill="var(--pink)" opacity=".45" />
      {/* ring */}
      {glow && <circle className="mascot__glow" cx="100" cy="170" r="24" fill="var(--amber)" opacity=".35" />}
      <circle cx="100" cy="170" r="16" fill="var(--device)" stroke="var(--amber)" strokeWidth="5" />
      <circle cx="100" cy="170" r="9" fill="none" stroke="var(--device-shade)" strokeWidth="3" />
    </svg>
  );
}
