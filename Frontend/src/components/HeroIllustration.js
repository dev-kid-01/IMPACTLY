import React from 'react';
import { FiTrendingUp, FiShield, FiHeart, FiActivity, FiCheckCircle } from 'react-icons/fi';

export default function HeroIllustration() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '580px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1200px'
      }}
    >
      {/* Ambient background volumetric lighting */}
      <div
        style={{
          position: 'absolute',
          width: '420px',
          height: '420px',
          background: 'radial-gradient(circle, rgba(152, 117, 255, 0.28) 0%, rgba(85, 214, 255, 0.16) 45%, transparent 72%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none',
          animation: 'auroraCenterPulse 8s infinite alternate ease-in-out'
        }}
      />

      {/* Main 3D Orbital Nexus Graphic */}
      <svg
        viewBox="0 0 560 500"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: 'relative',
          zIndex: 1,
          filter: 'drop-shadow(0 25px 40px rgba(0, 0, 0, 0.6))'
        }}
      >
        <defs>
          <linearGradient id="orbVioletCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9875FF" />
            <stop offset="60%" stopColor="#55D6FF" />
            <stop offset="100%" stopColor="#C4B5FD" />
          </linearGradient>

          <linearGradient id="coreGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#C4B5FD" />
            <stop offset="80%" stopColor="#9875FF" />
            <stop offset="100%" stopColor="#10101C" />
          </linearGradient>

          <linearGradient id="cyanTrail" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#55D6FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#9875FF" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="singularityCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#C4B5FD" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#9875FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#080810" stopOpacity="0" />
          </radialGradient>

          <filter id="coreBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="hudShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000000" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Outer Coordinate Grid / Radar Disc */}
        <g opacity="0.25">
          <circle cx="280" cy="250" r="210" stroke="#9875FF" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="280" cy="250" r="170" stroke="#55D6FF" strokeWidth="1" strokeDasharray="2 6" />
          <circle cx="280" cy="250" r="120" stroke="#C4B5FD" strokeWidth="0.8" />
          <line x1="70" y1="250" x2="490" y2="250" stroke="#9875FF" strokeWidth="0.8" strokeDasharray="3 3" />
          <line x1="280" y1="40" x2="280" y2="460" stroke="#55D6FF" strokeWidth="0.8" strokeDasharray="3 3" />
        </g>

        {/* 3D Inclined Primary Ring Alpha (Electric Violet) */}
        <g transform="translate(280, 250) rotate(-28) scale(1, 0.44)">
          <circle
            cx="0"
            cy="0"
            r="190"
            stroke="url(#orbVioletCyan)"
            strokeWidth="3"
            fill="none"
            strokeDasharray="600"
            strokeDashoffset="120"
            style={{ animation: 'spinRing 24s linear infinite' }}
          />
          {/* Orbital Satellite Node */}
          <circle cx="190" cy="0" r="7" fill="#55D6FF" filter="drop-shadow(0 0 8px #55D6FF)" />
          <circle cx="-190" cy="0" r="5" fill="#9875FF" filter="drop-shadow(0 0 6px #9875FF)" />
        </g>

        {/* 3D Inclined Secondary Ring Beta (Icy Cyan) */}
        <g transform="translate(280, 250) rotate(38) scale(1, 0.48)">
          <circle
            cx="0"
            cy="0"
            r="150"
            stroke="#55D6FF"
            strokeWidth="2.5"
            strokeOpacity="0.75"
            fill="none"
            strokeDasharray="16 12"
          />
          {/* Satellites */}
          <circle cx="0" cy="150" r="6" fill="#C4B5FD" filter="drop-shadow(0 0 8px #C4B5FD)" />
          <circle cx="0" cy="-150" r="4" fill="#FFFFFF" />
        </g>

        {/* 3D Polar Ring Gamma */}
        <g transform="translate(280, 250) rotate(82) scale(1, 0.38)">
          <circle
            cx="0"
            cy="0"
            r="115"
            stroke="#9875FF"
            strokeWidth="1.8"
            strokeOpacity="0.6"
            fill="none"
            strokeDasharray="6 6"
          />
        </g>

        {/* Singularity Halo & Radial Energy Waves */}
        <circle cx="280" cy="250" r="95" fill="url(#singularityCore)" />

        {/* Central Geometric Isometric Nexus Core */}
        <g filter="url(#coreBlur)">
          {/* Top Rhombus */}
          <polygon
            points="280,185 335,215 280,245 225,215"
            fill="url(#coreGlow)"
            opacity="0.9"
          />
          {/* Left Rhombus */}
          <polygon
            points="225,215 280,245 280,315 225,285"
            fill="#10101C"
            stroke="#9875FF"
            strokeWidth="1.5"
          />
          {/* Right Rhombus */}
          <polygon
            points="280,245 335,215 335,285 280,315"
            fill="#171727"
            stroke="#55D6FF"
            strokeWidth="1.5"
          />
          {/* Radiant Core Energy Dot */}
          <circle cx="280" cy="245" r="8" fill="#FFFFFF" filter="drop-shadow(0 0 10px #FFFFFF)" />
        </g>

        {/* Constellation Nodes & Micro-Laser Links */}
        <g opacity="0.85">
          {/* Node 1 */}
          <line x1="280" y1="245" x2="160" y2="140" stroke="#9875FF" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="160" cy="140" r="5" fill="#55D6FF" />
          <circle cx="160" cy="140" r="12" stroke="#55D6FF" strokeWidth="0.8" opacity="0.4" />

          {/* Node 2 */}
          <line x1="280" y1="245" x2="410" y2="155" stroke="#55D6FF" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="410" cy="155" r="5" fill="#9875FF" />
          <circle cx="410" cy="155" r="14" stroke="#9875FF" strokeWidth="0.8" opacity="0.4" />

          {/* Node 3 */}
          <line x1="280" y1="245" x2="385" y2="350" stroke="#C4B5FD" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="385" cy="350" r="5" fill="#55D6FF" />

          {/* Node 4 */}
          <line x1="280" y1="245" x2="145" y2="340" stroke="#9875FF" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="145" cy="340" r="4" fill="#C4B5FD" />
        </g>
      </svg>

      {/* Floating Translucent HUD Glass Card 1 (Top Right): Capital Inflow */}
      <div
        className="hud-card hud-top-right"
        style={{
          position: 'absolute',
          top: '28px',
          right: '-12px',
          background: 'rgba(23, 23, 39, 0.78)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(85, 214, 255, 0.35)',
          borderRadius: '16px',
          padding: '14px 18px',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.5), 0 0 20px rgba(85, 214, 255, 0.2)',
          zIndex: 3,
          minWidth: '200px',
          animation: 'hudFloatSlow 6s ease-in-out infinite'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#55D6FF',
                boxShadow: '0 0 8px #55D6FF'
              }}
            />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#55D6FF', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              LIVE CAPITAL
            </span>
          </div>
          <span style={{ fontSize: '0.72rem', color: '#34D399', fontWeight: 700 }}>+28.4%</span>
        </div>

        <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#F8F7FF', fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>
          $4,280,000+
        </div>

        {/* Mini SVG Sparkline */}
        <div style={{ marginTop: '8px' }}>
          <svg width="100%" height="24" viewBox="0 0 160 24" fill="none">
            <path
              d="M 0 18 Q 30 14, 60 16 T 110 8 T 160 3"
              stroke="#55D6FF"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 0 18 Q 30 14, 60 16 T 110 8 T 160 3 L 160 24 L 0 24 Z"
              fill="url(#cyanTrail)"
              opacity="0.3"
            />
          </svg>
        </div>
      </div>

      {/* Floating Translucent HUD Glass Card 2 (Bottom Left): Verified Milestone */}
      <div
        className="hud-card hud-bottom-left"
        style={{
          position: 'absolute',
          bottom: '36px',
          left: '-16px',
          background: 'rgba(23, 23, 39, 0.78)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(152, 117, 255, 0.35)',
          borderRadius: '16px',
          padding: '14px 18px',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.5), 0 0 20px rgba(152, 117, 255, 0.2)',
          zIndex: 3,
          minWidth: '210px',
          animation: 'hudFloatSlow 6s ease-in-out infinite',
          animationDelay: '-3s'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, rgba(152, 117, 255, 0.25) 0%, rgba(85, 214, 255, 0.2) 100%)',
              border: '1px solid rgba(152, 117, 255, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#C4B5FD',
              flexShrink: 0
            }}
          >
            <FiCheckCircle size={18} />
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#C4B5FD', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              VERIFIED LIVES IMPACTED
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F8F7FF', fontFamily: 'var(--font-display)' }}>
              150,000+
            </div>
          </div>
        </div>

        <div style={{ marginTop: '8px', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <FiActivity size={12} color="#55D6FF" />
          <span>Real-time cryptographic audit</span>
        </div>
      </div>

      <style>{`
        @keyframes auroraCenterPulse {
          0% {
            transform: scale(0.95);
            opacity: 0.3;
          }
          100% {
            transform: scale(1.15);
            opacity: 0.5;
          }
        }

        @keyframes hudFloatSlow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @media (max-width: 768px) {
          .hud-top-right {
            right: 0 !important;
            top: 10px !important;
            transform: scale(0.85);
          }
          .hud-bottom-left {
            left: 0 !important;
            bottom: 10px !important;
            transform: scale(0.85);
          }
        }
      `}</style>
    </div>
  );
}
