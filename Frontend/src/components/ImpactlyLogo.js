import React from 'react';
import { Link } from 'react-router-dom';

export default function ImpactlyLogo({
  size = 'md',
  withText = true,
  showTagline = false,
  to = '/'
}) {
  let symbolSize = 36;
  let fontSize = 22;
  let taglineSize = 8;
  let gap = 12;

  if (size === 'sm') {
    symbolSize = 28;
    fontSize = 19;
    taglineSize = 7;
    gap = 10;
  } else if (size === 'lg') {
    symbolSize = 46;
    fontSize = 28;
    taglineSize = 9;
    gap = 14;
  } else if (size === 'xl') {
    symbolSize = 58;
    fontSize = 36;
    taglineSize = 11;
    gap = 16;
  }

  const logoGraphic = (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${gap}px`,
        textDecoration: 'none',
        userSelect: 'none'
      }}
    >
      {/* Avant-Garde Obsidian Aurora Geometric Nexus */}
      <svg
        width={symbolSize}
        height={symbolSize}
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, filter: 'drop-shadow(0 0 12px rgba(152, 117, 255, 0.45))' }}
      >
        <defs>
          <linearGradient id={`aurora-violet-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="50%" stopColor="#9875FF" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id={`aurora-cyan-${size}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#55D6FF" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <radialGradient id={`core-glow-${size}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#C4B5FD" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#9875FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Core Halo */}
        <circle cx="30" cy="30" r="14" fill={`url(#core-glow-${size})`} opacity="0.3" />

        {/* Isometric Diamond / Hyper-Ring Facet 1 (Electric Violet Loop) */}
        <path
          d="M30 6 L48 19 L48 37 L30 54 L30 44 L40 33 L40 23 L30 16 Z"
          fill={`url(#aurora-violet-${size})`}
        />

        {/* Isometric Diamond / Hyper-Ring Facet 2 (Icy Cyan Loop) */}
        <path
          d="M30 6 L12 19 L12 37 L30 54 L30 44 L20 33 L20 23 L30 16 Z"
          fill={`url(#aurora-cyan-${size})`}
        />

        {/* Central Luminous Node (Impact Epicenter) */}
        <circle cx="30" cy="30" r="5" fill="#FFFFFF" />
        <circle cx="30" cy="30" r="2.5" fill="#080810" />

        {/* Dynamic Energy Intersection Ray */}
        <line
          x1="18"
          y1="15"
          x2="42"
          y2="45"
          stroke="#C4B5FD"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2 3"
          opacity="0.8"
        />
      </svg>

      {/* Futuristic Wordmark */}
      {withText && (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontFamily: "'Inter', 'Manrope', -apple-system, sans-serif",
              fontWeight: 800,
              fontSize: `${fontSize}px`,
              letterSpacing: '-0.035em',
              lineHeight: 1,
              color: '#F8F7FF',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <span>IMPACT</span>
            <span
              style={{
                background: 'linear-gradient(135deg, #C4B5FD 0%, #9875FF 60%, #55D6FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}
            >
              LY
            </span>
            <span
              style={{
                width: size === 'sm' ? 4 : 5,
                height: size === 'sm' ? 4 : 5,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #9875FF 0%, #55D6FF 100%)',
                marginLeft: 4,
                boxShadow: '0 0 8px #55D6FF',
                display: 'inline-block'
              }}
            />
          </div>

          {showTagline && (
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: `${taglineSize}px`,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#9292A8',
                marginTop: '4px'
              }}
            >
              Together, We Create Impact
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (to) {
    return (
      <Link to={to} style={{ textDecoration: 'none' }}>
        {logoGraphic}
      </Link>
    );
  }

  return logoGraphic;
}
