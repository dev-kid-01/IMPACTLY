import React, { useState, useEffect } from 'react';
import { Link, useLocation, useHistory } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut, FiArrowRight, FiPlusCircle } from 'react-icons/fi';
import ImpactlyLogo from './ImpactlyLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const history = useHistory();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (location.pathname === '/') {
        const sections = ['hero', 'different', 'about', 'community', 'stats', 'contact'];
        const scrollPosition = window.scrollY + 140;

        for (const sectionId of sections) {
          const el = document.getElementById(sectionId);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(sectionId);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    showToast('You have been signed out safely.', 'info', 'Signed Out');
    history.push('/');
  };

  const navLinks = [
    { label: 'Overview', id: 'hero' },
    { label: 'Protocol', id: 'different' },
    { label: 'Philosophy', id: 'about' },
    { label: 'Initiatives', id: 'community' },
    { label: 'Metrics', id: 'stats' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      history.push(`/#${sectionId}`);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        const yOffset = -76;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
        setActiveSection(sectionId);
      }
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: scrolled ? 'rgba(8, 8, 16, 0.88)' : 'rgba(8, 8, 16, 0.62)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid',
        borderColor: scrolled ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.03)',
        boxShadow: scrolled ? '0 10px 30px -10px rgba(0, 0, 0, 0.7)' : 'none',
        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '76px'
        }}
      >
        {/* Left: Brand Logo */}
        <ImpactlyLogo size="md" lightMode={true} to="/" />

        {/* Center: Desktop Navigation Links */}
        <div
          className="desktop-links"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '32px'
          }}
        >
          {navLinks.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '0.9rem',
                  color: isActive ? '#F8F7FF' : 'var(--text-muted)',
                  cursor: 'pointer',
                  position: 'relative',
                  padding: '8px 0',
                  letterSpacing: '0.01em',
                  transition: 'all var(--transition-fast)'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = '#F8F7FF';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--text-muted)';
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: 'linear-gradient(90deg, #9875FF 0%, #55D6FF 100%)',
                      boxShadow: '0 0 10px rgba(152, 117, 255, 0.8)',
                      borderRadius: '2px'
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right: Auth Action Buttons */}
        <div
          className="desktop-auth"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px'
          }}
        >
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Link
                to="/initiatives/new"
                className="btn btn-glass btn-sm"
                style={{ fontSize: '0.85rem' }}
              >
                <FiPlusCircle size={15} color="#55D6FF" />
                <span>New Initiative</span>
              </Link>

              <Link
                to="/dashboard"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  padding: '6px 14px',
                  background: 'rgba(23, 23, 39, 0.85)',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  transition: 'all var(--transition-fast)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(152, 117, 255, 0.4)';
                  e.currentTarget.style.background = 'rgba(31, 31, 53, 0.95)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.background = 'rgba(23, 23, 39, 0.85)';
                }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #9875FF 0%, #55D6FF 100%)',
                    color: '#080810',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '12px'
                  }}
                >
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.875rem', color: '#F8F7FF' }}>
                  {user?.name?.split(' ')[0] || 'Dashboard'}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                className="btn btn-ghost btn-sm"
                title="Sign out"
                style={{ padding: '8px', color: 'var(--text-muted)' }}
              >
                <FiLogOut size={17} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <Link
                to="/login"
                style={{
                  color: '#CBD5E1',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  transition: 'color var(--transition-fast)'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F8F7FF')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#CBD5E1')}
              >
                Sign In
              </Link>
              <Link to="/register" className="btn btn-aurora btn-sm">
                <span>Start Your Journey</span>
                <FiArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
          style={{
            display: 'none',
            padding: '8px',
            color: '#F8F7FF',
            cursor: 'pointer'
          }}
        >
          {mobileMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            backgroundColor: 'rgba(16, 16, 28, 0.98)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(24px)',
            padding: '20px 24px 28px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.8)',
            animation: 'modalOverlayFade 0.2s ease-out'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: '#F8F7FF',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)'
                }}
              >
                {item.label}
              </a>
            ))}

            <div style={{ paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-glass"
                  >
                    <FiUser size={16} />
                    <span>My Dashboard</span>
                  </Link>
                  <Link
                    to="/initiatives/new"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-cyan"
                  >
                    <FiPlusCircle size={16} />
                    <span>New Initiative</span>
                  </Link>
                  <button onClick={handleLogout} className="btn btn-danger">
                    <FiLogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-glass"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-aurora"
                  >
                    <span>Start Your Journey</span>
                    <FiArrowRight size={16} />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-links {
            display: none !important;
          }
          .desktop-auth {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
}
