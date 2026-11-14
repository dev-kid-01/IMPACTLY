import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiGithub,
  FiTwitter,
  FiLinkedin,
  FiInstagram,
  FiHeart,
  FiMail,
  FiArrowRight,
  FiCheck,
  FiActivity
} from 'react-icons/fi';
import ImpactlyLogo from './ImpactlyLogo';
import { useToast } from '../context/ToastContext';

export default function Footer() {
  const { showToast } = useToast();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    showToast(
      'Thank you! You are now subscribed to the IMPACTLY Dispatch.',
      'success',
      'Subscribed'
    );
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        backgroundColor: '#080810',
        color: 'var(--text-muted)',
        paddingTop: '80px',
        paddingBottom: '40px',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        marginTop: 'auto',
        position: 'relative',
        zIndex: 2
      }}
    >
      <div className="container">
        {/* Newsletter Signup Row */}
        <div
          style={{
            background: 'linear-gradient(145deg, #10101C 0%, #171727 60%, #1F1F35 100%)',
            border: '1px solid rgba(152, 117, 255, 0.25)',
            borderRadius: 'var(--radius-xl)',
            padding: '36px 40px',
            marginBottom: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)'
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#C4B5FD'
              }}
            >
              STAY INFORMED
            </span>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#F8F7FF', marginTop: '4px' }}>
              Subscribe to the IMPACTLY Dispatch
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
              Monthly field intelligence, verified milestone releases, and grassroots victories.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            style={{
              display: 'flex',
              gap: '10px',
              maxWidth: '420px',
              width: '100%'
            }}
          >
            <div style={{ position: 'relative', flex: 1 }}>
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(8, 8, 16, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: 'var(--radius-md)',
                  color: '#F8F7FF',
                  fontSize: '0.9rem',
                  outline: 'none'
                }}
              />
            </div>
            <button type="submit" className="btn btn-aurora" style={{ padding: '12px 22px' }}>
              {subscribed ? (
                <>
                  <FiCheck size={16} />
                  <span>Joined</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <FiArrowRight size={16} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Architectural Footer Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: '48px',
            marginBottom: '64px'
          }}
          className="footer-grid"
        >
          {/* Brand Column */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <ImpactlyLogo size="lg" lightMode={true} showTagline={true} />
            </div>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.925rem',
                lineHeight: 1.7,
                maxWidth: '360px',
                marginBottom: '24px'
              }}
            >
              IMPACTLY is the next-generation social impact protocol connecting grassroots pioneers, verified non-profits, and passionate backers to architect radical real-world change.
            </p>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(23, 23, 39, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#CBD5E1',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#55D6FF';
                  e.currentTarget.style.borderColor = 'rgba(85, 214, 255, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#CBD5E1';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                }}
              >
                <FiTwitter size={16} />
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(23, 23, 39, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#CBD5E1',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#9875FF';
                  e.currentTarget.style.borderColor = 'rgba(152, 117, 255, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#CBD5E1';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                }}
              >
                <FiGithub size={16} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(23, 23, 39, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#CBD5E1',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#55D6FF';
                  e.currentTarget.style.borderColor = 'rgba(85, 214, 255, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#CBD5E1';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                }}
              >
                <FiLinkedin size={16} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(23, 23, 39, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#CBD5E1',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#C4B5FD';
                  e.currentTarget.style.borderColor = 'rgba(196, 181, 253, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#CBD5E1';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                }}
              >
                <FiInstagram size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div>
            <h4
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#F8F7FF',
                marginBottom: '20px'
              }}
            >
              Platform
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>
                <a
                  href="/#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('hero');
                  }}
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Overview
                </a>
              </li>
              <li>
                <a
                  href="/#different"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('different');
                  }}
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Protocol Engine
                </a>
              </li>
              <li>
                <a
                  href="/#community"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('community');
                  }}
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Active Causes
                </a>
              </li>
              <li>
                <a
                  href="/#stats"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('stats');
                  }}
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Global Telemetry
                </a>
              </li>
              <li>
                <Link
                  to="/register"
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Register Initiative
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Ecosystem */}
          <div>
            <h4
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#F8F7FF',
                marginBottom: '20px'
              }}
            >
              Ecosystem
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('about');
                  }}
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Philosophy
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Advisory Support
                </a>
              </li>
              <li>
                <Link
                  to="/login"
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Partner Portal
                </Link>
              </li>
              <li>
                <a
                  href="#status"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast('All 4 API clusters operating at 100% capacity.', 'info', 'Cluster Status');
                  }}
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Network Status
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Governance & Security */}
          <div>
            <h4
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#F8F7FF',
                marginBottom: '20px'
              }}
            >
              Integrity
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => showToast('Escrow Protocol v2.4 fully audited and verified.', 'info')}>
                  Escrow Audits
                </span>
              </li>
              <li>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => showToast('Zero-knowledge proofs protect backer privacy.', 'info')}>
                  Privacy Guarantee
                </span>
              </li>
              <li>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => showToast('Terms of Service: All initiatives subject to non-profit verification.', 'info')}>
                  Terms of Service
                </span>
              </li>
              <li>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => showToast('SOC2 Type II & Open Source Smart Contract verified.', 'info')}>
                  Security Compliance
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            paddingTop: '32px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '0.85rem',
            color: 'var(--text-muted)'
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} IMPACTLY Platform Inc. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#34D399',
                boxShadow: '0 0 8px #34D399'
              }}
            />
            <span style={{ color: '#CBD5E1', fontWeight: 600 }}>Escrow Network v2.4 Active</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 36px !important;
          }
        }
        @media (max-width: 580px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
