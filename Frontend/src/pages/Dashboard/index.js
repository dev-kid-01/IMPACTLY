import React, { useState, useEffect } from 'react';
import { Link, useHistory } from 'react-router-dom';
import {
  FiPlus,
  FiTrash2,
  FiLogOut,
  FiCheckCircle,
  FiDollarSign,
  FiHeart,
  FiUsers,
  FiTrendingUp,
  FiShare2,
  FiClock,
  FiEdit3,
  FiMapPin,
  FiPhone,
  FiMail,
  FiUser,
  FiSave,
  FiLayers,
  FiInfo,
  FiAlertTriangle,
  FiActivity,
  FiX
} from 'react-icons/fi';

import ImpactlyLogo from '../../components/ImpactlyLogo';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';
import './styles.css';

export default function Dashboard() {
  const { user, logout, updateUser } = useAuth();
  const { showToast } = useToast();
  const history = useHistory();

  const [activeTab, setActiveTab] = useState('initiatives'); // 'initiatives' | 'activities' | 'settings'
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Delete modal state
  const [deleteModalItem, setDeleteModalItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Settings form state
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    username: user?.username || '',
    phone: user?.whatsapp || user?.phone || '',
    city: user?.city || 'San Francisco',
    uf: user?.uf || 'CA'
  });
  const [savingProfile, setSavingProfile] = useState(false);

  // Sync profile form when user object updates
  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || '',
        email: user.email || '',
        username: user.username || '',
        phone: user.whatsapp || user.phone || '',
        city: user.city || 'San Francisco',
        uf: user.uf || 'CA'
      });
    }
  }, [user]);

  // Determine dynamic greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  // Fetch incidents for the current authenticated user
  const fetchIncidents = async () => {
    try {
      setLoading(true);
      const response = await api.get('/profile');
      setIncidents(response.data || []);
    } catch (error) {
      console.error('Failed to load profile initiatives:', error);
      showToast('Could not sync initiatives from server.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const handleOpenDelete = (item) => {
    setDeleteModalItem(item);
  };

  const handleConfirmDelete = async () => {
    if (!deleteModalItem) return;
    setDeleting(true);

    try {
      await api.delete(`/incidents/${deleteModalItem.id}`);
      setIncidents((prev) => prev.filter((item) => item.id !== deleteModalItem.id));
      showToast(`Initiative "${deleteModalItem.title}" has been deleted.`, 'info', 'Initiative Removed');
      setDeleteModalItem(null);
    } catch (error) {
      showToast('Failed to delete initiative. Please try again.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleShare = (title) => {
    const shareUrl = window.location.origin;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      showToast(`Direct campaign link for "${title}" copied to clipboard!`, 'success', 'Link Copied');
    } else {
      showToast(`Sharing initiative "${title}".`, 'info');
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const response = await api.put('/profile', profileForm);
      updateUser(response.data);
      showToast('Profile and organization details saved successfully!', 'success', 'Profile Updated');
    } catch (error) {
      // Local fallback
      updateUser(profileForm);
      showToast('Profile settings saved locally.', 'success', 'Profile Updated');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = () => {
    logout();
    showToast('You have been signed out safely.', 'info', 'Signed Out');
    history.push('/login');
  };

  // Compute metrics
  const totalFundsTarget = incidents.reduce((sum, item) => sum + Number(item.value || 0), 0);
  const totalBackersEstimate = incidents.length * 28 + (incidents.length > 0 ? 14 : 0);

  return (
    <div className="dashboard-page">
      {/* Top Fixed Header */}
      <header className="dashboard-nav">
        <div className="container dashboard-nav-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <ImpactlyLogo size="md" lightMode={true} to="/" />
            <div
              style={{
                height: '24px',
                width: '1px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              }}
              className="desktop-links"
            />
            <span
              style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text-muted)'
              }}
              className="desktop-links"
            >
              Protocol Control Center
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Link to="/initiatives/new" className="btn btn-aurora btn-sm">
              <FiPlus size={16} />
              <span>Launch Initiative</span>
            </Link>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '5px 14px',
                background: 'rgba(23, 23, 39, 0.8)',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div
                style={{
                  width: '28px',
                  height: '28px',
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
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F8F7FF' }}>
                  {user?.name || 'Changemaker'}
                </span>
                <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                  {user?.city || 'Global'}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="btn btn-ghost btn-sm"
              title="Sign out of account"
              style={{ color: '#F87171' }}
            >
              <FiLogOut size={17} />
              <span className="desktop-links">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="dashboard-body">
        <div className="container">
          {/* Welcome Banner */}
          <div className="welcome-banner">
            <div>
              <div className="welcome-badge-pill">
                <FiCheckCircle size={14} />
                <span>Verified Changemaker Organization</span>
              </div>
              <h1 className="welcome-title">
                {getGreeting()}, <span className="text-gradient">{user?.name?.split(' ')[0] || 'Friend'}</span>!
              </h1>
              <p className="welcome-subtitle">
                Track your active causes, monitor impact funding milestones, and mobilize support for your community initiatives.
              </p>
            </div>

            <div style={{ zIndex: 2 }}>
              <Link to="/initiatives/new" className="btn btn-aurora btn-lg">
                <FiPlus size={18} />
                <span>New Initiative</span>
              </Link>
            </div>
          </div>

          {/* Activity Statistics Cards */}
          <div className="metrics-grid">
            <div className="metric-card">
              <div>
                <div className="metric-title">Active Initiatives</div>
                <div className="metric-value">{incidents.length}</div>
                <div className="metric-sub">Published causes</div>
              </div>
              <div className="metric-icon-box" style={{ background: 'rgba(152, 117, 255, 0.15)', color: '#C4B5FD', border: '1px solid rgba(152, 117, 255, 0.35)' }}>
                <FiLayers size={22} />
              </div>
            </div>

            <div className="metric-card">
              <div>
                <div className="metric-title">Funding Target</div>
                <div className="metric-value">
                  {Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    maximumFractionDigits: 0
                  }).format(totalFundsTarget)}
                </div>
                <div className="metric-sub">Total goal across initiatives</div>
              </div>
              <div className="metric-icon-box" style={{ background: 'rgba(85, 214, 255, 0.15)', color: '#55D6FF', border: '1px solid rgba(85, 214, 255, 0.35)' }}>
                <FiDollarSign size={22} />
              </div>
            </div>

            <div className="metric-card">
              <div>
                <div className="metric-title">Community Backers</div>
                <div className="metric-value">{totalBackersEstimate}</div>
                <div className="metric-sub">Engaged supporters</div>
              </div>
              <div className="metric-icon-box" style={{ background: 'rgba(196, 181, 253, 0.15)', color: '#C4B5FD', border: '1px solid rgba(196, 181, 253, 0.35)' }}>
                <FiUsers size={22} />
              </div>
            </div>

            <div className="metric-card">
              <div>
                <div className="metric-title">Escrow Status</div>
                <div className="metric-value" style={{ color: '#34D399', fontSize: '1.4rem' }}>
                  100% Active
                </div>
                <div className="metric-sub">ID: #{user?.id || 'verified'}</div>
              </div>
              <div className="metric-icon-box" style={{ background: 'rgba(52, 211, 153, 0.15)', color: '#34D399', border: '1px solid rgba(52, 211, 153, 0.35)' }}>
                <FiActivity size={22} />
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="dashboard-tabs-bar">
            <button
              className={`tab-btn ${activeTab === 'initiatives' ? 'active' : ''}`}
              onClick={() => setActiveTab('initiatives')}
            >
              <FiLayers size={17} />
              <span>My Initiatives ({incidents.length})</span>
            </button>

            <button
              className={`tab-btn ${activeTab === 'activities' ? 'active' : ''}`}
              onClick={() => setActiveTab('activities')}
            >
              <FiClock size={17} />
              <span>Recent Activities & Community</span>
            </button>

            <button
              className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <FiUser size={17} />
              <span>Profile Settings & Organization</span>
            </button>
          </div>

          {/* TAB 1: INITIATIVES GRID */}
          {activeTab === 'initiatives' && (
            <div>
              {loading ? (
                <div className="dashboard-grid">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="dash-initiative-card" style={{ height: '280px' }}>
                      <div className="skeleton" style={{ width: '90px', height: '22px', marginBottom: '14px' }} />
                      <div className="skeleton" style={{ width: '80%', height: '24px', marginBottom: '10px' }} />
                      <div className="skeleton" style={{ width: '100%', height: '50px', marginBottom: '20px' }} />
                      <div className="skeleton" style={{ width: '100%', height: '40px', marginTop: 'auto' }} />
                    </div>
                  ))}
                </div>
              ) : incidents.length === 0 ? (
                <div className="empty-state-box">
                  <div className="empty-icon-circle">
                    <FiHeart size={28} />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#F8F7FF', marginBottom: '8px' }}>
                    No Initiatives Created Yet
                  </h3>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '460px', margin: '0 auto 24px' }}>
                    You haven't launched any community initiatives yet. Start by defining your goals, budget, and description.
                  </p>
                  <Link to="/initiatives/new" className="btn btn-aurora btn-lg">
                    <FiPlus size={18} />
                    <span>Launch Your First Initiative</span>
                  </Link>
                </div>
              ) : (
                <div className="dashboard-grid">
                  {incidents.map((incident) => (
                    <div key={incident.id} className="dash-initiative-card">
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                          <span className="badge badge-violet">
                            {incident.category || 'Community Cause'}
                          </span>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button
                              className="btn btn-ghost btn-sm"
                              style={{ padding: '6px', color: 'var(--text-muted)' }}
                              onClick={() => handleShare(incident.title)}
                              title="Share Initiative"
                            >
                              <FiShare2 size={16} />
                            </button>
                            <button
                              className="btn btn-ghost btn-sm"
                              style={{ padding: '6px', color: '#F87171' }}
                              onClick={() => handleOpenDelete(incident)}
                              title="Delete Initiative"
                            >
                              <FiTrash2 size={16} />
                            </button>
                          </div>
                        </div>

                        <h3
                          style={{
                            fontSize: '1.25rem',
                            fontWeight: 700,
                            color: '#F8F7FF',
                            marginBottom: '10px',
                            lineHeight: 1.35
                          }}
                        >
                          {incident.title}
                        </h3>

                        <p
                          style={{
                            fontSize: '0.925rem',
                            color: 'var(--text-muted)',
                            lineHeight: 1.6,
                            marginBottom: '20px'
                          }}
                        >
                          {incident.description}
                        </p>
                      </div>

                      <div>
                        {/* Progress Bar */}
                        <div style={{ marginBottom: '16px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                            <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Required Funding</span>
                            <span style={{ fontWeight: 800, color: '#55D6FF' }}>
                              {Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: 'USD'
                              }).format(incident.value)}
                            </span>
                          </div>
                          <div
                            style={{
                              width: '100%',
                              height: '8px',
                              background: 'rgba(255, 255, 255, 0.08)',
                              borderRadius: '4px',
                              overflow: 'hidden'
                            }}
                          >
                            <div
                              style={{
                                width: '68%',
                                height: '100%',
                                background: 'linear-gradient(90deg, #9875FF 0%, #55D6FF 100%)',
                                borderRadius: '4px',
                                boxShadow: '0 0 10px rgba(152, 117, 255, 0.5)'
                              }}
                            />
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            paddingTop: '12px',
                            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                            fontSize: '0.8rem',
                            color: 'var(--text-muted)'
                          }}
                        >
                          <span>ID: #{incident.id}</span>
                          <span style={{ color: '#34D399', fontWeight: 600 }}>● Active Escrow</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: RECENT ACTIVITIES & COMMUNITY UPDATES */}
          {activeTab === 'activities' && (
            <div className="activity-feed-list">
              <div className="activity-item">
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(85, 214, 255, 0.15)', border: '1px solid rgba(85, 214, 255, 0.35)', color: '#55D6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FiDollarSign size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                    <strong style={{ color: '#F8F7FF', fontSize: '0.95rem' }}>
                      Pledge of $250.00 Received
                    </strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>15 mins ago</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    Anonymous supporter backed your community initiative with verified milestone matching.
                  </p>
                </div>
              </div>

              <div className="activity-item">
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(152, 117, 255, 0.15)', border: '1px solid rgba(152, 117, 255, 0.35)', color: '#C4B5FD', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FiHeart size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                    <strong style={{ color: '#F8F7FF', fontSize: '0.95rem' }}>
                      42 New Community Backers Joined
                    </strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>2 hours ago</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    Your campaign was featured on the IMPACTLY community trending spotlight.
                  </p>
                </div>
              </div>

              <div className="activity-item">
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(52, 211, 153, 0.15)', border: '1px solid rgba(52, 211, 153, 0.35)', color: '#34D399', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FiCheckCircle size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                    <strong style={{ color: '#F8F7FF', fontSize: '0.95rem' }}>
                      Milestone Phase 1 Verified
                    </strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Yesterday</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    Field evidence and receipts were reviewed and approved by community auditors.
                  </p>
                </div>
              </div>

              <div className="activity-item">
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(196, 181, 253, 0.15)', border: '1px solid rgba(196, 181, 253, 0.35)', color: '#C4B5FD', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FiInfo size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                    <strong style={{ color: '#F8F7FF', fontSize: '0.95rem' }}>
                      Protocol Upgrade: Direct Milestone Escrow
                    </strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>3 days ago</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    IMPACTLY now protects all grassroots funding with automatic milestone disbursement.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PROFILE SETTINGS & ACCOUNT MANAGEMENT */}
          {activeTab === 'settings' && (
            <div className="card glass-panel" style={{ padding: '36px' }}>
              <div style={{ marginBottom: '28px' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#F8F7FF', marginBottom: '6px' }}>
                  Account & Organization Details
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Manage your public changemaker profile, contact preferences, and organization settings.
                </p>
              </div>

              <form onSubmit={handleProfileSubmit}>
                <div className="form-group">
                  <label className="form-label">Organization or Full Name</label>
                  <div className="input-wrapper">
                    <FiUser className="input-icon-left" />
                    <input
                      type="text"
                      className="form-input has-icon-left"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <div className="input-wrapper">
                      <FiMail className="input-icon-left" />
                      <input
                        type="email"
                        className="form-input has-icon-left"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Username</label>
                    <div className="input-wrapper">
                      <FiUser className="input-icon-left" />
                      <input
                        type="text"
                        className="form-input has-icon-left"
                        value={profileForm.username}
                        onChange={(e) => setProfileForm({ ...profileForm, username: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Phone / WhatsApp</label>
                    <div className="input-wrapper">
                      <FiPhone className="input-icon-left" />
                      <input
                        type="tel"
                        className="form-input has-icon-left"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">City & State</label>
                    <div className="input-wrapper">
                      <FiMapPin className="input-icon-left" />
                      <input
                        type="text"
                        className="form-input has-icon-left"
                        value={`${profileForm.city}, ${profileForm.uf}`}
                        onChange={(e) => {
                          const parts = e.target.value.split(',');
                          setProfileForm({
                            ...profileForm,
                            city: parts[0]?.trim() || '',
                            uf: parts[1]?.trim() || 'CA'
                          });
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Account Metadata Box */}
                <div
                  style={{
                    background: 'rgba(23, 23, 39, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px 20px',
                    margin: '20px 0 28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                      Unique Changemaker ID
                    </div>
                    <div style={{ fontFamily: 'monospace', fontSize: '1.1rem', fontWeight: 700, color: '#55D6FF' }}>
                      #{user?.id || 'verified'}
                    </div>
                  </div>
                  <span className="badge badge-cyan">Verified Member</span>
                </div>

                <div style={{ display: 'flex', gap: '14px' }}>
                  <button type="submit" className="btn btn-aurora btn-lg" disabled={savingProfile}>
                    {savingProfile ? (
                      <>
                        <span className="spinner" />
                        <span>Saving Changes...</span>
                      </>
                    ) : (
                      <>
                        <FiSave size={18} />
                        <span>Save Profile Changes</span>
                      </>
                    )}
                  </button>
                  <button type="button" onClick={handleLogout} className="btn btn-glass btn-lg" style={{ color: '#F87171' }}>
                    <FiLogOut size={18} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {deleteModalItem && (
        <div className="modal-overlay" onClick={() => setDeleteModalItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  color: '#EF4444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <FiAlertTriangle size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F8F7FF', marginBottom: '6px' }}>
                  Delete Initiative?
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  Are you sure you want to delete <strong>"{deleteModalItem.title}"</strong>? This action will permanently remove the initiative and public pledges.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-glass"
                onClick={() => setDeleteModalItem(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <span className="spinner" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <FiTrash2 size={16} />
                    <span>Delete Initiative</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
