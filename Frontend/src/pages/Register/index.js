import React, { useState, useEffect } from 'react';
import { Link, useHistory } from 'react-router-dom';
import {
  FiUser,
  FiMail,
  FiAtSign,
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiAlertCircle,
  FiCheckCircle,
  FiCheck,
  FiMapPin,
  FiX
} from 'react-icons/fi';

import AuthIllustration from '../../components/AuthIllustration';
import ImpactlyLogo from '../../components/ImpactlyLogo';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import './styles.css';

export default function Register() {
  const { register, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const history = useHistory();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    phone: '',
    city: 'San Francisco',
    uf: 'CA',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [termsModalOpen, setTermsModalOpen] = useState(false);

  // If already authenticated, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      history.replace('/dashboard');
    }
  }, [isAuthenticated, history]);

  // Dynamic password criteria evaluations
  const criteria = {
    length: formData.password.length >= 8,
    number: /[0-9]/.test(formData.password),
    uppercase: /[A-Z]/.test(formData.password),
    symbol: /[^A-Za-z0-9]/.test(formData.password)
  };

  const calculateStrength = () => {
    if (!formData.password) return { label: 'None', class: '', percent: 0 };
    let met = 0;
    if (criteria.length) met++;
    if (criteria.number) met++;
    if (criteria.uppercase) met++;
    if (criteria.symbol) met++;

    if (met <= 1) return { label: 'Weak', class: 'weak', percent: 25 };
    if (met <= 3) return { label: 'Fair', class: 'fair', percent: 65 };
    return { label: 'Strong', class: 'strong', percent: 100 };
  };

  const strength = calculateStrength();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }

    if (!formData.password) {
      errs.password = 'Password is required.';
    } else if (formData.password.length < 8) {
      errs.password = 'Password must be at least 8 characters long.';
    }

    if (formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.agreeTerms) {
      errs.agreeTerms = 'You must accept the Terms of Service to continue.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (loading) return; // Prevent double submit

    if (!validate()) {
      showToast('Please review the highlighted form errors.', 'error');
      return;
    }

    setLoading(true);
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      username: formData.username.trim(),
      phone: formData.phone.trim(),
      whatsapp: formData.phone.trim(),
      city: formData.city.trim(),
      uf: formData.uf.trim(),
      password: formData.password
    };

    const result = await register(payload);
    setLoading(false);

    if (result.success) {
      showToast(
        `Welcome to IMPACTLY, ${result.user.name}! Your account is active.`,
        'success',
        'Account Created'
      );
      history.push('/dashboard');
    } else {
      showToast(result.error, 'error', 'Registration Failed');
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        {/* Left Column: Branding & Illustration */}
        <div className="register-sidebar">
          <AuthIllustration
            headline="Start funding and championing initiatives that truly matter."
            subtitle="Join over 12,000 changemakers, verified non-profits, and grassroots leaders uniting to create measurable, positive change."
          />
        </div>

        {/* Right Column: Clean Registration Form */}
        <div className="register-form-column">
          <div className="register-mobile-logo">
            <ImpactlyLogo size="md" lightMode={true} to="/" />
          </div>

          <div className="register-header">
            <h1 className="register-heading">
              Create Your <span className="text-gradient">Account</span>
            </h1>
            <p className="register-subtitle">
              Join IMPACTLY and start launching or backing high-impact initiatives today.
            </p>
          </div>

          <form onSubmit={handleRegister} noValidate>
            {/* Full Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="reg-name">
                Full Name or Organization Name
              </label>
              <div className="input-wrapper">
                <FiUser className="input-icon-left" />
                <input
                  id="reg-name"
                  type="text"
                  name="name"
                  className={`form-input has-icon-left ${errors.name ? 'is-error' : ''}`}
                  placeholder="e.g. Alex Rivera or Hope Foundation"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              {errors.name && (
                <div className="form-error">
                  <FiAlertCircle size={14} />
                  <span>{errors.name}</span>
                </div>
              )}
            </div>

            {/* Email Address & Username (Side by Side) */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="reg-email">
                  Email Address
                </label>
                <div className="input-wrapper">
                  <FiMail className="input-icon-left" />
                  <input
                    id="reg-email"
                    type="email"
                    name="email"
                    className={`form-input has-icon-left ${errors.email ? 'is-error' : ''}`}
                    placeholder="name@organization.org"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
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

              <div className="form-group">
                <label className="form-label" htmlFor="reg-username">
                  Username (Optional)
                </label>
                <div className="input-wrapper">
                  <FiAtSign className="input-icon-left" />
                  <input
                    id="reg-username"
                    type="text"
                    name="username"
                    className="form-input has-icon-left"
                    placeholder="alex_rivera"
                    value={formData.username}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* City & State (Side by Side) */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="reg-city">
                  City
                </label>
                <div className="input-wrapper">
                  <FiMapPin className="input-icon-left" />
                  <input
                    id="reg-city"
                    type="text"
                    name="city"
                    className="form-input has-icon-left"
                    placeholder="San Francisco"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-uf">
                  State / Region
                </label>
                <input
                  id="reg-uf"
                  type="text"
                  name="uf"
                  className="form-input"
                  placeholder="CA"
                  value={formData.uf}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label" htmlFor="reg-phone">
                Phone Number (Optional)
              </label>
              <div className="input-wrapper">
                <FiPhone className="input-icon-left" />
                <input
                  id="reg-phone"
                  type="tel"
                  name="phone"
                  className="form-input has-icon-left"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">
                Password
              </label>
              <div className="input-wrapper">
                <FiLock className="input-icon-left" />
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className={`form-input has-icon-left has-icon-right ${errors.password ? 'is-error' : ''}`}
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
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

              {/* Password Strength Meter */}
              {formData.password && (
                <div className="strength-meter-wrapper">
                  <div className="strength-meter-bar">
                    <div className={`strength-meter-fill ${strength.class}`} />
                  </div>
                  <div className="strength-text">
                    <span style={{ color: 'var(--text-muted)' }}>Security Strength</span>
                    <span className={`strength-label-${strength.class}`}>{strength.label}</span>
                  </div>
                </div>
              )}

              {errors.password && (
                <div className="form-error">
                  <FiAlertCircle size={14} />
                  <span>{errors.password}</span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label className="form-label" htmlFor="reg-confirm-password">
                Confirm Password
              </label>
              <div className="input-wrapper">
                <FiLock className="input-icon-left" />
                <input
                  id="reg-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  className={`form-input has-icon-left has-icon-right ${errors.confirmPassword ? 'is-error' : ''}`}
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="input-icon-right"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {errors.confirmPassword && (
                <div className="form-error">
                  <FiAlertCircle size={14} />
                  <span>{errors.confirmPassword}</span>
                </div>
              )}
            </div>

            {/* Terms and Conditions Checkbox */}
            <div className="terms-row">
              <input
                id="terms-check"
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
              />
              <label htmlFor="terms-check">
                I agree to the{' '}
                <a
                  href="#terms"
                  onClick={(e) => {
                    e.preventDefault();
                    setTermsModalOpen(true);
                  }}
                >
                  Terms of Service
                </a>{' '}
                and Privacy Protocol.
              </label>
            </div>
            {errors.agreeTerms && (
              <div className="form-error" style={{ marginTop: '-14px', marginBottom: '16px' }}>
                <FiAlertCircle size={14} />
                <span>{errors.agreeTerms}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-aurora btn-lg"
              disabled={loading}
              style={{ width: '100%' }}
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <FiArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Switch to Sign In */}
          <div className="register-footer">
            <span>Already have an account?</span>{' '}
            <Link to="/login" className="register-switch-link">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Terms of Service Modal */}
      {termsModalOpen && (
        <div className="modal-overlay" onClick={() => setTermsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#F8F7FF' }}>
                IMPACTLY Community Protocol
              </h3>
              <button
                onClick={() => setTermsModalOpen(false)}
                style={{ color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
              >
                <FiX size={20} />
              </button>
            </div>
            <div style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.6, maxHeight: '280px', overflowY: 'auto', paddingRight: '8px', marginBottom: '20px' }}>
              <p style={{ marginBottom: '12px' }}>
                <strong>1. Radical Transparency:</strong> All initiatives published on IMPACTLY must accurately state their beneficiaries, funding goals, and implementation plans.
              </p>
              <p style={{ marginBottom: '12px' }}>
                <strong>2. Milestone Escrow:</strong> Project leads agree to provide photo updates and expenditure receipts before consecutive funding disbursements are cleared.
              </p>
              <p style={{ marginBottom: '12px' }}>
                <strong>3. Non-Profit Validity:</strong> We protect our community from fraudulent or deceptive campaigns. Misleading activities will result in immediate termination.
              </p>
              <p>
                <strong>4. Data Security:</strong> User passwords and credentials are cryptographically protected using industry-standard salted PBKDF2 SHA-512 hashing.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-aurora"
              style={{ width: '100%' }}
              onClick={() => {
                setFormData((prev) => ({ ...prev, agreeTerms: true }));
                if (errors.agreeTerms) setErrors((prev) => ({ ...prev, agreeTerms: null }));
                setTermsModalOpen(false);
              }}
            >
              I Accept the Terms
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
