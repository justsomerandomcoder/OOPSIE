// Pip — Oopsie's mascot. A small, round, slightly judgmental mochi.
// Pure SVG, no external assets. Expressions only change the face.

const INK = 'var(--pip-ink, #2d2640)';

const Eyes = ({ expression }) => {
  switch (expression) {
    case 'happy':
      return (
        <g fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round">
          <path d="M39 66 Q45 57.5 51 66" />
          <path d="M69 66 Q75 57.5 81 66" />
        </g>
      );
    case 'excited':
      return (
        <g>
          <circle cx="45" cy="63" r="7" fill={INK} />
          <circle cx="75" cy="63" r="7" fill={INK} />
          <circle cx="47.5" cy="60.5" r="2.6" fill="#fff" />
          <circle cx="77.5" cy="60.5" r="2.6" fill="#fff" />
          <circle cx="43" cy="66" r="1.2" fill="#fff" />
          <circle cx="73" cy="66" r="1.2" fill="#fff" />
        </g>
      );
    case 'confused':
      return (
        <g>
          <circle cx="45" cy="64" r="5" fill={INK} />
          <circle cx="76" cy="63" r="3.4" fill={INK} />
          <path d="M37 53 L52 56" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M70 52 Q76 48 83 53" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'sleepy':
      return (
        <g fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round">
          <path d="M39 64 Q45 69.5 51 64" />
          <path d="M69 64 Q75 69.5 81 64" />
        </g>
      );
    case 'shocked':
      return (
        <g>
          <circle cx="45" cy="63" r="8" fill="#fff" stroke={INK} strokeWidth="3.5" />
          <circle cx="75" cy="63" r="8" fill="#fff" stroke={INK} strokeWidth="3.5" />
          <circle cx="45" cy="63" r="3" fill={INK} />
          <circle cx="75" cy="63" r="3" fill={INK} />
        </g>
      );
    case 'mischievous':
      return (
        <g>
          <circle cx="45" cy="65" r="5.5" fill={INK} />
          <circle cx="75" cy="65" r="5.5" fill={INK} />
          <path d="M37 60 L53 63 L53 58 L37 58 Z" fill="var(--pip-body-top, #ffd6e7)" />
          <path d="M67 63 L83 60 L83 58 L67 58 Z" fill="var(--pip-body-top, #ffd6e7)" />
          <path d="M37 60 L53 63.5" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M67 63.5 L83 60" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 'disappointed':
      return (
        <g>
          <path d="M39 65 L51 65" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M69 65 L81 65" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M38 57 L51 59" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity=".6" />
          <path d="M82 57 L69 59" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity=".6" />
        </g>
      );
    default:
      return null;
  }
};

const Mouth = ({ expression }) => {
  switch (expression) {
    case 'happy':
      return <path d="M53 77 Q60 84 67 77" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />;
    case 'excited':
      return (
        <g>
          <path d="M51 75 Q60 90 69 75 Z" fill={INK} strokeLinejoin="round" stroke={INK} strokeWidth="2" />
          <path d="M55 81.5 Q60 78 65 81.5 Q60 86 55 81.5 Z" fill="#ff7aa8" />
        </g>
      );
    case 'confused':
      return <path d="M52 80 q4 -5 8 0 t8 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />;
    case 'sleepy':
      return <ellipse cx="60" cy="80" rx="3.5" ry="4.5" fill={INK} />;
    case 'shocked':
      return <ellipse cx="60" cy="82" rx="5.5" ry="7" fill={INK} />;
    case 'mischievous':
      return <path d="M52 79 Q61 84 69 74" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />;
    case 'disappointed':
      return <path d="M53 82 Q60 77 67 82" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />;
    default:
      return null;
  }
};

const Extras = ({ expression }) => {
  if (expression === 'sleepy')
    return (
      <g fill={INK} fontFamily="Fredoka, sans-serif" fontWeight="700" className="pip-zzz">
        <text x="92" y="36" fontSize="14">z</text>
        <text x="101" y="24" fontSize="10">z</text>
      </g>
    );
  if (expression === 'confused')
    return (
      <text x="92" y="38" fill="var(--lavender-strong, #9b7ede)" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="22">
        ?
      </text>
    );
  if (expression === 'shocked')
    return (
      <text x="94" y="38" fill="var(--pink-strong, #ff7aa8)" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="22">
        !
      </text>
    );
  if (expression === 'excited')
    return (
      <g fill="var(--lavender-strong, #9b7ede)">
        <path d="M100 30 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 z" />
        <path d="M18 34 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 z" />
      </g>
    );
  if (expression === 'disappointed')
    return <path d="M88 50 q3 6 0 9 q-3 -3 0 -9 z" fill="#8ec5ff" />;
  return null;
};

export default function Pip({ expression = 'happy', size = 120, bob = false, className = '', title }) {
  const gid = `pipgrad-${expression}`;
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={`pip ${bob ? 'pip-bob' : ''} ${className}`}
      role="img"
      aria-label={title || `Pip looking ${expression}`}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--pip-body-top, #ffd6e7)" />
          <stop offset="1" stopColor="var(--pip-body-bottom, #ffb3cf)" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="110" rx="34" ry="5" fill="var(--pip-shadow, rgba(45,38,64,.12))" />
      {/* little curl on top */}
      <path d="M60 25 C57 13 67 8 71.5 13.5 C75 18 69.5 22.5 66 19.5" fill="none" stroke="var(--lavender-strong, #9b7ede)" strokeWidth="4.5" strokeLinecap="round" />
      {/* feet */}
      <ellipse cx="44" cy="104" rx="9" ry="5.5" fill="var(--pip-body-bottom, #ffb3cf)" stroke={INK} strokeWidth="3" />
      <ellipse cx="76" cy="104" rx="9" ry="5.5" fill="var(--pip-body-bottom, #ffb3cf)" stroke={INK} strokeWidth="3" />
      {/* body */}
      <path
        d="M60 24 C88 24 105 44 105 70 C105 94 87 106 60 106 C33 106 15 94 15 70 C15 44 32 24 60 24 Z"
        fill={`url(#${gid})`}
        stroke={INK}
        strokeWidth="3.5"
      />
      {/* shine */}
      <path d="M30 52 Q33 39 45 33" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".75" />
      {/* cheeks */}
      <ellipse cx="33" cy="77" rx="7" ry="4.5" fill="#ff8fb8" opacity=".55" />
      <ellipse cx="87" cy="77" rx="7" ry="4.5" fill="#ff8fb8" opacity=".55" />
      <Eyes expression={expression} />
      <Mouth expression={expression} />
      <Extras expression={expression} />
    </svg>
  );
}

export const PIP_EXPRESSIONS = ['happy', 'excited', 'confused', 'sleepy', 'shocked', 'mischievous', 'disappointed'];
