import React, { useState, useEffect } from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiCheckCircle,
  FiAlertCircle,
  FiX,
  FiZap
} from 'react-icons/fi';

import AuthIllustration from '../../components/AuthIllustration';
import ImpactlyLogo from '../../components/ImpactlyLogo';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import './styles.css';

export default function SignIn() {
  const { login, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const history = useHistory();
  const location = useLocation();

  const [email, setEmail] = useState(() => localStorage.getItem('impactly_remembered_email') || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(() => !!localStorage.getItem('impactly_remembered_email'));
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resettingPassword, setResettingPassword] = useState(false);

  // If already authenticated, redirect to dashboard immediately
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || '/dashboard';
      history.replace(from);
    }
  }, [isAuthenticated, history, location]);

  const validate = () => {
    const errs = {};
    if (!email.trim()) {
      errs.email = 'Email address or username is required.';
    }

    if (!password) {
      errs.password = 'Password is required.';
    } else if (password.length < 4) {
      errs.password = 'Password must be at least 4 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (loading) return; // Prevent double submit

    if (!validate()) {
      showToast('Please correct the highlighted fields.', 'error');
      return;
    }

    setLoading(true);

    if (rememberMe) {
      localStorage.setItem('impactly_remembered_email', email.trim());
    } else {
      localStorage.removeItem('impactly_remembered_email');
    }

    const result = await login(email.trim(), password);
    setLoading(false);

    if (result.success) {
      showToast(`Welcome back, ${result.user.name}!`, 'success', 'Sign In Successful');
      const from = location.state?.from?.pathname || '/dashboard';
      history.push(from);
    } else {
      showToast(result.error, 'error', 'Authentication Failed');
    }
  };

  const fillDemoAccount = () => {
    setEmail('alex.test@impactly.org');
    setPassword('Password123!');
    setErrors({});
    showToast('Demo credentials populated. Click Sign In to continue.', 'info', 'Demo Ready');
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!resetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    setResettingPassword(true);
    setTimeout(() => {
      setResettingPassword(false);
      setForgotModalOpen(false);
      showToast(
        `Password reset instructions dispatched to ${resetEmail.trim()}. Check your inbox.`,
        'success',
        'Reset Dispatched'
      );
    }, 700);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Column: Obsidian Branding & Illustration */}
        <div className="auth-sidebar">
          <AuthIllustration
            headline="Accelerate real-world change through verified community escrow."
            subtitle="Access your initiatives, track cryptographic milestones, and communicate with global backers in real-time."
          />
        </div>

        {/* Right Column: Clean Authentication Form */}
        <div className="auth-form-column">
          <div className="auth-mobile-logo">
            <ImpactlyLogo size="md" lightMode={true} to="/" />
          </div>

          <div className="auth-header">
            <h1 className="auth-heading">
              Welcome <span className="text-gradient">Back</span>
            </h1>
            <p className="auth-subtitle">Sign in to your IMPACTLY changemaker dashboard.</p>
          </div>

          {/* Quick Demo Fill Pill */}
          <div className="demo-badge-bar">
            <span style={{ color: '#CBD5E1', fontSize: '0.825rem' }}>
              <strong>Demo Account:</strong> alex.test@impactly.org
            </span>
            <button type="button" className="demo-fill-btn" onClick={fillDemoAccount}>
              <FiZap size={13} />
              <span>One-Click Fill</span>
            </button>
          </div>

          <form onSubmit={handleSignIn} noValidate>
            {/* Email Address / Username */}
            <div className="form-group">
              <label className="form-label" htmlFor="email-input">
                Email Address or Username
              </label>
              <div className="input-wrapper">
                <FiMail className="input-icon-left" />
                <input
                  id="email-input"
                  type="text"
                  className={`form-input has-icon-left ${errors.email ? 'is-error' : ''}`}
                  placeholder="name@organization.org or username"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: null });
                  }}
                  autoComplete="username"
                  required
                />
              </div>
              {errors.email && (
                <div className="form-error">
                  <FiAlertCircle size={14} />
                  <span>{errors.email}</span>
                </div>
              )}
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label" htmlFor="password-input">
                Password
              </label>
              <div className="input-wrapper">
                <FiLock className="input-icon-left" />
                <input
                  id="password-input"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input has-icon-left has-icon-right ${errors.password ? 'is-error' : ''}`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: null });
                  }}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="input-icon-right"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {errors.password && (
                <div className="form-error">
                  <FiAlertCircle size={14} />
                  <span>{errors.password}</span>
                </div>
              )}
            </div>

            {/* Options: Remember Me & Forgot Password */}
            <div className="auth-options">
              <label className="remember-checkbox">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password-link"
                onClick={() => {
                  setResetEmail(email);
                  setForgotModalOpen(true);
                }}
              >
                Forgot password?
              </button>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="btn btn-aurora btn-lg"
              disabled={loading}
              style={{ width: '100%' }}
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <FiArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Switch to Registration */}
          <div className="auth-footer">
            <span>Don't have an account yet?</span>{' '}
            <Link to="/register" className="auth-link">
              Create an Account
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="modal-overlay" onClick={() => setForgotModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#F8F7FF' }}>
                Reset Your Password
              </h3>
              <button
                onClick={() => setForgotModalOpen(false)}
                style={{ color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
              >
                <FiX size={20} />
              </button>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Enter your registered email address and our authentication service will dispatch a secure reset token.
            </p>
            <form onSubmit={handleForgotPassword}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="name@organization.org"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button
                  type="button"
                  className="btn btn-glass"
                  style={{ flex: 1 }}
                  onClick={() => setForgotModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-aurora"
                  style={{ flex: 1 }}
                  disabled={resettingPassword}
                >
                  {resettingPassword ? (
                    <>
                      <span className="spinner" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send Reset Link</span>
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
