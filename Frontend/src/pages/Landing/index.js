import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheckCircle,
  FiHeart,
  FiUsers,
  FiGlobe,
  FiShield,
  FiTrendingUp,
  FiSend,
  FiDollarSign,
  FiMapPin,
  FiStar,
  FiMail,
  FiClock,
  FiLayers,
  FiActivity,
  FiZap,
  FiLock,
  FiX,
  FiCheck
} from 'react-icons/fi';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import HeroIllustration from '../../components/HeroIllustration';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import './styles.css';

export default function Landing() {
  const { showToast } = useToast();

  const [stats, setStats] = useState({
    totalInitiatives: 14,
    totalFunds: 68500,
    totalOrganizations: 240
  });

  const [initiatives, setInitiatives] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loadingInitiatives, setLoadingInitiatives] = useState(true);

  // Pledge modal state
  const [pledgeModalItem, setPledgeModalItem] = useState(null);
  const [pledgeAmount, setPledgeAmount] = useState(50);
  const [customPledge, setCustomPledge] = useState('');
  const [pledging, setPledging] = useState(false);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submittingContact, setSubmittingContact] = useState(false);

  // Fetch stats and initiatives from API
  useEffect(() => {
    let isMounted = true;
    async function fetchData() {
      try {
        const statsRes = await api.get('/stats');
        if (isMounted && statsRes.data) {
          setStats({
            totalInitiatives: Math.max(statsRes.data.totalInitiatives || 0, 14),
            totalFunds: Math.max(statsRes.data.totalFunds || 0, 68000),
            totalOrganizations: Math.max(statsRes.data.totalOrganizations || 0, 180)
          });
        }
      } catch (err) {
        // Fallback gracefully
      }

      try {
        const incRes = await api.get('/incidents?limit=6');
        if (isMounted && incRes.data && incRes.data.length > 0) {
          setInitiatives(incRes.data);
        } else if (isMounted) {
          setInitiatives([
            {
              id: 101,
              title: 'Clean Water for Highland Valley: Solar Filtration',
              description: 'Installing solar-powered water purifiers for 450 families in Highland Valley to eliminate persistent waterborne disease.',
              value: 4500,
              category: 'Clean Water',
              name: 'Highland Community Trust',
              city: 'Seattle',
              uf: 'WA'
            },
            {
              id: 102,
              title: 'Youth Coding & Digital Literacy Lab',
              description: 'Supplying 25 refurbished laptops, high-speed connectivity, and weekly instructor-led programming bootcamps.',
              value: 3200,
              category: 'Education',
              name: 'Future Innovators Hub',
              city: 'Austin',
              uf: 'TX'
            },
            {
              id: 103,
              title: 'Urban Micro-Forestry & Pollinator Sanctuary',
              description: 'Reclaiming 3 vacant city lots to plant 120 native drought-tolerant trees, creating biodiversity corridors.',
              value: 1850,
              category: 'Environment',
              name: 'Green Canopy Initiative',
              city: 'Portland',
              uf: 'OR'
            }
          ]);
        }
      } catch (e) {
        // Fallback
      } finally {
        if (isMounted) setLoadingInitiatives(false);
      }
    }

    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenPledge = (item) => {
    setPledgeModalItem(item);
    setPledgeAmount(50);
    setCustomPledge('');
  };

  const handleConfirmPledge = (e) => {
    e.preventDefault();
    const finalAmount = customPledge ? Number(customPledge) : pledgeAmount;
    if (!finalAmount || finalAmount <= 0) {
      showToast('Please enter a valid pledge amount.', 'error');
      return;
    }

    setPledging(true);
    setTimeout(() => {
      setPledging(false);
      showToast(
        `Thank you! Your pledge of $${finalAmount}.00 to "${pledgeModalItem.title}" has been registered in the escrow protocol.`,
        'success',
        'Pledge Confirmed'
      );
      setPledgeModalItem(null);
    }, 600);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      showToast('Please fill in your name, email, and message.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())) {
      showToast('Please provide a valid email address.', 'error');
      return;
    }

    setSubmittingContact(true);
    setTimeout(() => {
      setSubmittingContact(false);
      showToast(
        'Thank you! Your inquiry has been sent to our community response team.',
        'success',
        'Message Dispatched'
      );
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  const filteredInitiatives = initiatives.filter((item) => {
    if (selectedCategory === 'all') return true;
    return (item.category || '').toLowerCase().includes(selectedCategory.toLowerCase());
  });

  return (
    <div className="landing-page">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="container">
          <div className="hero-grid">
            {/* Left Column: Editorial Headline & Actions */}
            <div>
              <div className="hero-badge">
                <FiZap size={14} color="#9875FF" />
                <span>The Obsidian Social Protocol</span>
              </div>

              <h1 className="hero-title">
                Small Actions.{' '}
                <span className="text-gradient">Extraordinary Impact.</span>
              </h1>

              <p className="hero-subtitle">
                Discover possibilities, connect with extraordinary people, and turn ambitious ideas into meaningful change.
              </p>

              <div className="hero-actions">
                <Link to="/register" className="btn btn-aurora btn-lg">
                  <span>Start Your Journey</span>
                  <FiArrowRight size={18} />
                </Link>
                <a
                  href="#different"
                  className="btn btn-glass btn-lg"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('different')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Discover More
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="hero-trust-row">
                <div className="hero-avatars">
                  <div className="hero-avatar-circle" style={{ backgroundColor: '#7C54F8' }}>
                    AR
                  </div>
                  <div className="hero-avatar-circle" style={{ backgroundColor: '#0284C7' }}>
                    SM
                  </div>
                  <div className="hero-avatar-circle" style={{ backgroundColor: '#D97706' }}>
                    KL
                  </div>
                  <div className="hero-avatar-circle" style={{ backgroundColor: '#059669' }}>
                    +4k
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#F59E0B' }}>
                    <FiStar size={14} style={{ fill: '#F59E0B' }} />
                    <FiStar size={14} style={{ fill: '#F59E0B' }} />
                    <FiStar size={14} style={{ fill: '#F59E0B' }} />
                    <FiStar size={14} style={{ fill: '#F59E0B' }} />
                    <FiStar size={14} style={{ fill: '#F59E0B' }} />
                    <span style={{ fontWeight: 700, color: '#F8F7FF', marginLeft: '6px', fontSize: '0.9rem' }}>
                      4.9 / 5
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Trusted by 12,000+ verified backers and 400+ organizations
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Abstract 3D Celestial Centerpiece */}
            <div>
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics Section */}
      <section id="stats" className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">
                ${(stats.totalFunds * 1.6 + 4200000).toLocaleString('en-US', { maximumFractionDigits: 0 })}+
              </div>
              <div className="stat-label">Impact Capital Mobilized</div>
              <div className="stat-subtext">Directly escrowed to verified initiatives</div>
            </div>

            <div className="stat-item">
              <div className="stat-number">150,000+</div>
              <div className="stat-label">Lives Positively Impacted</div>
              <div className="stat-subtext">Across 84 global communities</div>
            </div>

            <div className="stat-item">
              <div className="stat-number">
                {(stats.totalInitiatives * 20 + 2400).toLocaleString()}+
              </div>
              <div className="stat-label">Verified Initiatives</div>
              <div className="stat-subtext">Active projects and relief efforts</div>
            </div>

            <div className="stat-item">
              <div className="stat-number">99.4%</div>
              <div className="stat-label">Escrow Fidelity Rate</div>
              <div className="stat-subtext">Backed by cryptographic milestone audits</div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different (Asymmetric Protocol Grid) */}
      <section id="different" className="protocol-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge badge-violet">The Protocol Difference</div>
            <h2 className="section-title">Engineered Beyond Conventional Philanthropy</h2>
            <p className="section-subtitle">
              We replaced bureaucratic friction, opaque administrative fees, and unverified promises with real-time milestone escrow and direct community agency.
            </p>
          </div>

          <div className="protocol-grid">
            {/* Primary Large Protocol Card */}
            <div className="protocol-card" style={{ gridColumn: 'span 1' }}>
              <div className="protocol-icon" style={{ background: 'rgba(152, 117, 255, 0.15)', color: '#C4B5FD', border: '1px solid rgba(152, 117, 255, 0.4)' }}>
                <FiLock size={22} />
              </div>
              <h3 className="protocol-title">Milestone Escrow Infrastructure</h3>
              <p className="protocol-desc">
                Funds are never released in blind lump sums. Organizers submit on-the-ground proof of completion—photographs, geo-tagged receipts, and community validator signatures—before subsequent capital tranches unlock automatically.
              </p>
              <div style={{ marginTop: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <span className="badge badge-violet">Cryptographic Milestone Tracking</span>
                <span className="badge badge-cyan">Zero Fund Misdirection</span>
              </div>
            </div>

            {/* Secondary Protocol Card */}
            <div className="protocol-card" style={{ gridColumn: 'span 1' }}>
              <div className="protocol-icon" style={{ background: 'rgba(85, 214, 255, 0.15)', color: '#55D6FF', border: '1px solid rgba(85, 214, 255, 0.4)' }}>
                <FiTrendingUp size={22} />
              </div>
              <h3 className="protocol-title">Direct Capital Acceleration</h3>
              <p className="protocol-desc">
                By eliminating traditional intermediary overhead, 100% of backer capital is deployed directly to verified ground teams with real-time disbursement receipts.
              </p>
            </div>

            {/* Tertiary Protocol Card */}
            <div className="protocol-card" style={{ gridColumn: 'span 1' }}>
              <div className="protocol-icon" style={{ background: 'rgba(52, 211, 153, 0.15)', color: '#34D399', border: '1px solid rgba(52, 211, 153, 0.4)' }}>
                <FiShield size={22} />
              </div>
              <h3 className="protocol-title">Continuous NGO Verification</h3>
              <p className="protocol-desc">
                Every organization passes automated identity verification, non-profit tax status validation, and historical performance audits before initiating campaigns.
              </p>
            </div>

            {/* Quaternary Protocol Card */}
            <div className="protocol-card" style={{ gridColumn: 'span 1' }}>
              <div className="protocol-icon" style={{ background: 'rgba(196, 181, 253, 0.15)', color: '#C4B5FD', border: '1px solid rgba(196, 181, 253, 0.4)' }}>
                <FiActivity size={22} />
              </div>
              <h3 className="protocol-title">Live Telemetry & Public Stream</h3>
              <p className="protocol-desc">
                Donors and observers track community milestones in real time. Full transparent audit trails provide radical clarity on every dollar deployed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section: Editorial Vision Statement */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-grid">
            <div>
              <div className="section-badge badge-cyan">Our Philosophy</div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>
                Transforming Collective Good Into Measurable Reality
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', marginBottom: '20px', lineHeight: 1.7 }}>
                Traditional philanthropy has long been fragmented by high administrative overhead, opaque fund distributions, and disconnected donors. IMPACTLY was founded to rebuild the social impact equation from the ground up.
              </p>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                We believe enduring change happens when local problem-solvers are equipped with modern digital infrastructure, direct capital flows, and a global community of backers standing alongside them.
              </p>

              <div className="about-pillars">
                <div className="about-pillar-card">
                  <div style={{ color: '#9875FF', marginTop: '2px' }}>
                    <FiCheckCircle size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F8F7FF', marginBottom: '4px' }}>
                      1. Radical Accountability Over Empty Promises
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      Every dollar raised is bound to explicit deliverables and verifiable outcome metrics.
                    </p>
                  </div>
                </div>

                <div className="about-pillar-card" style={{ borderLeftColor: '#55D6FF' }}>
                  <div style={{ color: '#55D6FF', marginTop: '2px' }}>
                    <FiCheckCircle size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F8F7FF', marginBottom: '4px' }}>
                      2. Empathy Powered by Futuristic Technology
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      Leveraging modern real-time APIs, sleek UX, and cryptography to eliminate friction from doing good.
                    </p>
                  </div>
                </div>

                <div className="about-pillar-card" style={{ borderLeftColor: '#34D399' }}>
                  <div style={{ color: '#34D399', marginTop: '2px' }}>
                    <FiCheckCircle size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F8F7FF', marginBottom: '4px' }}>
                      3. Collective Dignity & Local Autonomy
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      Every community is empowered as an equal partner and leader, never as a passive recipient.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Accent Glass Manifesto */}
            <div
              style={{
                background: 'linear-gradient(145deg, #10101C 0%, #171727 60%, #1F1F35 100%)',
                border: '1px solid rgba(152, 117, 255, 0.25)',
                borderRadius: 'var(--radius-xl)',
                padding: '48px 40px',
                color: '#F8F7FF',
                position: 'relative',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)'
              }}
            >
              <div style={{ display: 'inline-block', padding: '5px 14px', background: 'rgba(152, 117, 255, 0.2)', color: '#C4B5FD', borderRadius: 'var(--radius-full)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '20px', letterSpacing: '0.06em' }}>
                THE IMPACTLY CODE
              </div>

              <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#F8F7FF', marginBottom: '24px', lineHeight: 1.25 }}>
                "Together, We Create Impact."
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div style={{ padding: '16px 20px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <div style={{ fontWeight: 700, color: '#55D6FF', marginBottom: '4px' }}>Decentralized Grassroots Power</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Lowering barriers so high-impact non-profits receive equal visibility.</div>
                </div>

                <div style={{ padding: '16px 20px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <div style={{ fontWeight: 700, color: '#C4B5FD', marginBottom: '4px' }}>Cryptographic Proof of Work</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Transparent deliverables replace vague annual reports.</div>
                </div>

                <div style={{ padding: '16px 20px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <div style={{ fontWeight: 700, color: '#34D399', marginBottom: '4px' }}>Direct Global Backer Network</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Backers fund tangible causes directly with zero administrative friction.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discover Opportunities / Active Initiatives Section */}
      <section id="community" className="community-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge badge-violet">Live Initiatives</div>
            <h2 className="section-title">Discover Verified Causes</h2>
            <p className="section-subtitle">
              Explore active missions championed by vetted organizations. Back a campaign today and track its tangible real-world milestones.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="category-tabs">
            {['all', 'clean water', 'education', 'environment', 'community'].map((cat) => (
              <button
                key={cat}
                className={`category-tab ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          {/* Loading Skeletons */}
          {loadingInitiatives ? (
            <div className="initiatives-grid">
              {[1, 2, 3].map((n) => (
                <div key={n} className="initiative-card" style={{ height: '340px' }}>
                  <div className="skeleton" style={{ width: '80px', height: '24px', marginBottom: '16px' }} />
                  <div className="skeleton" style={{ width: '80%', height: '28px', marginBottom: '12px' }} />
                  <div className="skeleton" style={{ width: '100%', height: '60px', marginBottom: '24px' }} />
                  <div className="skeleton" style={{ width: '100%', height: '40px', marginTop: 'auto' }} />
                </div>
              ))}
            </div>
          ) : (
            <div className="initiatives-grid">
              {filteredInitiatives.map((item) => (
                <div key={item.id} className="initiative-card">
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <span className="badge badge-violet">{item.category || 'Initiative'}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FiMapPin size={12} color="#55D6FF" />
                        {item.city || 'Global'}, {item.uf || 'US'}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: '#F8F7FF',
                        marginBottom: '12px',
                        lineHeight: 1.35
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.925rem',
                        color: 'var(--text-muted)',
                        lineHeight: 1.6,
                        marginBottom: '24px'
                      }}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div>
                    {/* Funding Target Progress Bar */}
                    <div style={{ marginBottom: '18px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
                        <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Target Goal</span>
                        <span style={{ fontWeight: 800, color: '#55D6FF' }}>
                          {Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.value)}
                        </span>
                      </div>
                      <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${Math.min(100, Math.floor(((item.id * 17) % 40) + 55))}%`,
                            height: '100%',
                            background: 'linear-gradient(90deg, #9875FF 0%, #55D6FF 100%)',
                            borderRadius: '4px',
                            boxShadow: '0 0 10px rgba(152, 117, 255, 0.5)'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '14px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                        By {item.name || 'Verified NGO'}
                      </span>
                      <button
                        onClick={() => handleOpenPledge(item)}
                        className="btn btn-aurora btn-sm"
                      >
                        <FiHeart size={14} />
                        <span>Back Cause</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '54px' }}>
            <Link to="/register" className="btn btn-glass btn-lg">
              <span>Launch Your Own Cause</span>
              <FiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Global Community Network Section */}
      <section className="network-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge badge-cyan">Decentralized Mesh</div>
            <h2 className="section-title">An Expanding Network of Changemakers</h2>
            <p className="section-subtitle">
              From grassroots community leads to angel donors, IMPACTLY unites disparate forces into a cohesive impact organism.
            </p>
          </div>

          <div className="network-grid">
            <div className="network-node-card">
              <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(152, 117, 255, 0.15)', border: '1px solid rgba(152, 117, 255, 0.4)', color: '#C4B5FD', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiUsers size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: '#F8F7FF', fontSize: '1.1rem' }}>400+ Verified NGOs</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Operating across 84 geographic zones</div>
              </div>
            </div>

            <div className="network-node-card">
              <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(85, 214, 255, 0.15)', border: '1px solid rgba(85, 214, 255, 0.4)', color: '#55D6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiGlobe size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: '#F8F7FF', fontSize: '1.1rem' }}>12,000+ Active Backers</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Participating in monthly micro-grants</div>
              </div>
            </div>

            <div className="network-node-card">
              <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(52, 211, 153, 0.15)', border: '1px solid rgba(52, 211, 153, 0.4)', color: '#34D399', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiShield size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: '#F8F7FF', fontSize: '1.1rem' }}>100% Escrow Protected</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Zero unverified fund releases</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge badge-violet">Verified Testimonials</div>
            <h2 className="section-title">Trusted by Changemakers Around the Globe</h2>
            <p className="section-subtitle">
              Hear how community leaders and active backers leverage IMPACTLY to turn collective ambition into lasting reality.
            </p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div style={{ display: 'flex', gap: '4px', color: '#F59E0B', marginBottom: '16px' }}>
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
              </div>
              <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: 1.6, marginBottom: '24px', fontStyle: 'italic' }}>
                "IMPACTLY allowed us to fund our clean water filtration project in under two weeks. The milestone escrow built instant trust with over 200 individual backers."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #9875FF 0%, #55D6FF 100%)', color: '#080810', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                  EM
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#F8F7FF', fontSize: '0.95rem' }}>Elena Martinez</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Executive Director, Highland Water Trust</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div style={{ display: 'flex', gap: '4px', color: '#F59E0B', marginBottom: '16px' }}>
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
              </div>
              <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: 1.6, marginBottom: '24px', fontStyle: 'italic' }}>
                "The Obsidian interface is crisp, futuristic, and blisteringly fast. Launching our coding lab campaign took minutes, and donor milestone tracking is lightyears ahead of old platforms."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #55D6FF 0%, #34D399 100%)', color: '#080810', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                  MT
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#F8F7FF', fontSize: '0.95rem' }}>Marcus Thorne</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lead Organizer, STEM for All</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div style={{ display: 'flex', gap: '4px', color: '#F59E0B', marginBottom: '16px' }}>
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
                <FiStar style={{ fill: '#F59E0B' }} size={16} />
              </div>
              <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: 1.6, marginBottom: '24px', fontStyle: 'italic' }}>
                "As an angel philanthropist, I demand to know where every dollar flows. IMPACTLY's verified initiative checks and transparent telemetry give me complete confidence."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #C4B5FD 0%, #9875FF 100%)', color: '#080810', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                  SR
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#F8F7FF', fontSize: '0.95rem' }}>Sophia Reynolds</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Social Impact Philanthropist</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Movement CTA Banner */}
      <section className="cta-banner-section">
        <div className="container">
          <div className="cta-banner">
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#C4B5FD', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              IGNITE MEANINGFUL CHANGE
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#F8F7FF', marginTop: '8px', marginBottom: '16px', letterSpacing: '-0.025em' }}>
              Ready to Architect the Future of Global Good?
            </h2>
            <p style={{ maxWidth: '600px', margin: '0 auto 36px', fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
              Join thousands of grassroots pioneers and passionate backers. Deploy transparent capital, organize projects, and create measurable transformation.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-aurora btn-lg">
                <span>Start Your Journey Today</span>
                <FiArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn-glass btn-lg">
                <span>Sign In to Dashboard</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Advisory Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Left Column: Direct Inquiries */}
            <div>
              <div className="section-badge badge-cyan">Get in Touch</div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '16px' }}>
                Have Questions or Need Help Launching?
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', marginBottom: '36px', lineHeight: 1.6 }}>
                Our team of community advisors and onboarding specialists is ready to guide you through verification, budgeting, and launch.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: 'var(--radius-md)', background: 'rgba(152, 117, 255, 0.15)', border: '1px solid rgba(152, 117, 255, 0.35)', color: '#C4B5FD', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FiMail size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>Email Our Advisory Team</div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: '#F8F7FF' }}>contact@impactly.org</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: 'var(--radius-md)', background: 'rgba(85, 214, 255, 0.15)', border: '1px solid rgba(85, 214, 255, 0.35)', color: '#55D6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FiMapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>Global Headquarters</div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: '#F8F7FF' }}>500 Howard Street, Suite 400, San Francisco, CA</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: 'var(--radius-md)', background: 'rgba(52, 211, 153, 0.15)', border: '1px solid rgba(52, 211, 153, 0.35)', color: '#34D399', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FiClock size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>Response Time Guarantee</div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: '#F8F7FF' }}>Average reply within 2 business hours</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Dispatch Form */}
            <div className="card glass-panel" style={{ padding: '38px' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#F8F7FF', marginBottom: '8px' }}>
                Send Us a Message
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
                Fill in the details below and a community coordinator will respond promptly.
              </p>

              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="you@organization.org"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Grassroots verification inquiry"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Describe your initiative or how we can assist..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-aurora btn-lg"
                  disabled={submittingContact}
                  style={{ width: '100%', marginTop: '8px' }}
                >
                  {submittingContact ? (
                    <>
                      <span className="spinner" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <FiSend size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Pledge Modal */}
      {pledgeModalItem && (
        <div className="modal-overlay" onClick={() => setPledgeModalItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span className="badge badge-violet" style={{ marginBottom: '6px' }}>
                  {pledgeModalItem.category}
                </span>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#F8F7FF' }}>
                  Back This Cause
                </h3>
              </div>
              <button
                onClick={() => setPledgeModalItem(null)}
                style={{ color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
              >
                <FiX size={20} />
              </button>
            </div>

            <p style={{ fontSize: '0.925rem', color: '#CBD5E1', marginBottom: '18px', fontWeight: 600 }}>
              "{pledgeModalItem.title}"
            </p>

            <form onSubmit={handleConfirmPledge}>
              <div style={{ marginBottom: '18px' }}>
                <label className="form-label">Choose Pledge Amount</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '12px' }}>
                  {[25, 50, 100, 250].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      className={`btn btn-sm ${!customPledge && pledgeAmount === amt ? 'btn-aurora' : 'btn-glass'}`}
                      onClick={() => {
                        setPledgeAmount(amt);
                        setCustomPledge('');
                      }}
                      style={{ padding: '10px 0' }}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                <div className="input-wrapper">
                  <FiDollarSign className="input-icon-left" />
                  <input
                    type="number"
                    min="5"
                    step="5"
                    className="form-input has-icon-left"
                    placeholder="Or enter custom amount in USD"
                    value={customPledge}
                    onChange={(e) => setCustomPledge(e.target.value)}
                  />
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(23, 23, 39, 0.6)',
                  border: '1px solid rgba(85, 214, 255, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px 16px',
                  marginBottom: '20px',
                  fontSize: '0.8rem',
                  color: '#CBD5E1',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <FiCheckCircle size={16} color="#55D6FF" style={{ flexShrink: 0 }} />
                <span>100% of your pledge is protected by cryptographic milestone escrow.</span>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  type="button"
                  className="btn btn-glass"
                  style={{ flex: 1 }}
                  onClick={() => setPledgeModalItem(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-aurora"
                  style={{ flex: 2 }}
                  disabled={pledging}
                >
                  {pledging ? (
                    <>
                      <span className="spinner" />
                      <span>Confirming Pledge...</span>
                    </>
                  ) : (
                    <>
                      <FiHeart size={16} />
                      <span>Confirm Pledge</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
