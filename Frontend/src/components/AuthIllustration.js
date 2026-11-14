import React from 'react';
import { FiCheckCircle, FiShield, FiTrendingUp, FiActivity, FiLayers } from 'react-icons/fi';
import ImpactlyLogo from './ImpactlyLogo';

export default function AuthIllustration({
  headline = 'Empowering changemakers to architect measurable global impact.',
  subtitle = 'Join an elite decentralized network of grassroots pioneers, verified NGOs, and active backers accelerating real-world transformation.'
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        padding: '48px',
        background: 'linear-gradient(155deg, #10101C 0%, #171727 60%, #080810 100%)',
        color: '#F8F7FF',
        borderRadius: '24px',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)'
      }}
    >
      {/* Decorative ambient aurora glows */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-15%',
          width: '340px',
          height: '340px',
          background: 'radial-gradient(circle, rgba(152, 117, 255, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-15%',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(85, 214, 255, 0.22) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />

      {/* Top Header Logo */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <ImpactlyLogo size="lg" lightMode={true} showTagline={true} />
      </div>

      {/* Centerpiece Vector Illustration: Futuristic Obsidian Nexus Engine */}
      <div
        style={{
          margin: '36px 0',
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        <svg width="340" height="230" viewBox="0 0 340 230" fill="none">
          <defs>
            <linearGradient id="authVioletCyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9875FF" />
              <stop offset="100%" stopColor="#55D6FF" />
            </linearGradient>
            <radialGradient id="authSingularity" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#C4B5FD" stopOpacity="0.6" />
              <stop offset="80%" stopColor="#9875FF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#10101C" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Coordinate Orbit Grids */}
          <circle cx="170" cy="115" r="92" fill="#0C0C16" stroke="#1F1F35" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="170" cy="115" r="54" fill="rgba(152, 117, 255, 0.08)" stroke="url(#authVioletCyan)" strokeWidth="1.5" />
          <circle cx="170" cy="115" r="28" fill="url(#authSingularity)" />
          <circle cx="170" cy="115" r="10" fill="#9875FF" filter="drop-shadow(0 0 8px #9875FF)" />

          {/* Connected Peripheral Nodes */}
          <g>
            <circle cx="85" cy="65" r="22" fill="#171727" stroke="#55D6FF" strokeWidth="1.8" />
            <circle cx="85" cy="65" r="7" fill="#55D6FF" filter="drop-shadow(0 0 6px #55D6FF)" />
            <line x1="104" y1="77" x2="150" y2="104" stroke="#55D6FF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          </g>

          <g>
            <circle cx="255" cy="65" r="22" fill="#171727" stroke="#9875FF" strokeWidth="1.8" />
            <circle cx="255" cy="65" r="7" fill="#9875FF" filter="drop-shadow(0 0 6px #9875FF)" />
            <line x1="236" y1="77" x2="190" y2="104" stroke="#9875FF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          </g>

          <g>
            <circle cx="95" cy="175" r="20" fill="#171727" stroke="#C4B5FD" strokeWidth="1.8" />
            <circle cx="95" cy="175" r="6" fill="#C4B5FD" />
            <line x1="112" y1="162" x2="152" y2="128" stroke="#C4B5FD" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          </g>

          <g>
            <circle cx="245" cy="175" r="20" fill="#171727" stroke="#55D6FF" strokeWidth="1.8" />
            <circle cx="245" cy="175" r="6" fill="#55D6FF" />
            <line x1="228" y1="162" x2="188" y2="128" stroke="#55D6FF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          </g>
        </svg>
      </div>

      {/* Main Content & Value Pillars */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <h3
          style={{
            fontSize: '1.45rem',
            fontWeight: 800,
            lineHeight: 1.35,
            color: '#F8F7FF',
            marginBottom: '12px',
            fontFamily: 'var(--font-display)'
          }}
        >
          {headline}
        </h3>

        <p
          style={{
            fontSize: '0.925rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '28px'
          }}
        >
          {subtitle}
        </p>

        {/* Feature Checkpoints */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                background: 'rgba(85, 214, 255, 0.15)',
                border: '1px solid rgba(85, 214, 255, 0.4)',
                color: '#55D6FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <FiCheckCircle size={14} />
            </div>
            <span style={{ fontSize: '0.875rem', color: '#CBD5E1', fontWeight: 500 }}>
              Milestone Escrow — Zero fund diversion risk
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                background: 'rgba(152, 117, 255, 0.15)',
                border: '1px solid rgba(152, 117, 255, 0.4)',
                color: '#9875FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <FiShield size={14} />
            </div>
            <span style={{ fontSize: '0.875rem', color: '#CBD5E1', fontWeight: 500 }}>
              Vetted Non-Profit & NGO Credentialing
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                background: 'rgba(196, 181, 253, 0.15)',
                border: '1px solid rgba(196, 181, 253, 0.4)',
                color: '#C4B5FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <FiActivity size={14} />
            </div>
            <span style={{ fontSize: '0.875rem', color: '#CBD5E1', fontWeight: 500 }}>
              Real-time telemetry, audit logs & public field updates
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div
        style={{
          marginTop: '32px',
          paddingTop: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          position: 'relative',
          zIndex: 2
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34D399', boxShadow: '0 0 6px #34D399' }} />
          Network Status: Operational
        </span>
        <span>Node Cluster: us-west-primary</span>
      </div>
    </div>
  );
}
