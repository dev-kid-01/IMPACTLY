import React, { useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import {
  FiArrowLeft,
  FiPlus,
  FiDollarSign,
  FiTag,
  FiFileText,
  FiCheckCircle,
  FiAlertCircle
} from 'react-icons/fi';

import ImpactlyLogo from '../../components/ImpactlyLogo';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';
import './styles.css';

export default function NewInitiative() {
  const history = useHistory();
  const { showToast } = useToast();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [category, setCategory] = useState('Clean Water');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!title.trim()) {
      errs.title = 'Initiative title is required.';
    } else if (title.trim().length < 5) {
      errs.title = 'Title must be at least 5 characters.';
    }

    if (!description.trim()) {
      errs.description = 'Please provide a clear description.';
    } else if (description.trim().length < 20) {
      errs.description = 'Description should be at least 20 characters to explain the project goals.';
    }

    if (!value || Number(value) <= 0) {
      errs.value = 'Please specify a valid funding target in USD.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (loading) return; // Prevent double submit

    if (!validate()) {
      showToast('Please fix the errors in your initiative form.', 'error');
      return;
    }

    setLoading(true);
    try {
      await api.post('/incidents', {
        title: title.trim(),
        description: description.trim(),
        value: Number(value),
        category
      });

      showToast(
        `Initiative "${title.trim()}" published to the escrow network!`,
        'success',
        'Initiative Live'
      );
      history.push('/dashboard');
    } catch (error) {
      console.error('Error creating initiative:', error);
      showToast(
        error.response?.data?.error || 'Failed to create initiative. Please try again.',
        'error',
        'Submission Error'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="new-initiative-page">
      <div className="new-initiative-container">
        {/* Left Sidebar */}
        <div className="initiative-sidebar">
          <div>
            <ImpactlyLogo size="lg" lightMode={true} showTagline={true} />

            <div style={{ marginTop: '48px' }}>
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 14px',
                  background: 'rgba(152, 117, 255, 0.15)',
                  border: '1px solid rgba(152, 117, 255, 0.35)',
                  color: '#C4B5FD',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  marginBottom: '16px'
                }}
              >
                NEW COMMUNITY CAUSE
              </span>

              <h2
                style={{
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: '#F8F7FF',
                  lineHeight: 1.25,
                  marginBottom: '16px'
                }}
              >
                Launch Your Next <span className="text-gradient">Impact Project</span>
              </h2>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Describe your initiative clearly. Community backers and angel philanthropists seek transparent budgets, actionable deliverables, and verifiable milestones.
              </p>
            </div>

            <div className="tips-box">
              <div className="tips-title">Keys to a Successful Campaign:</div>
              <ul className="tips-list">
                <li>
                  <FiCheckCircle size={15} color="#55D6FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>State the exact local challenge and intended beneficiaries.</span>
                </li>
                <li>
                  <FiCheckCircle size={15} color="#55D6FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Break down the capital target into realistic phase deliverables.</span>
                </li>
                <li>
                  <FiCheckCircle size={15} color="#55D6FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Commit to publishing photo & receipt milestone updates.</span>
                </li>
              </ul>
            </div>
          </div>

          <Link
            to="/dashboard"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#CBD5E1',
              fontWeight: 600,
              fontSize: '0.9rem',
              marginTop: '32px',
              transition: 'color var(--transition-fast)'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#CBD5E1')}
          >
            <FiArrowLeft size={16} />
            <span>Back to Dashboard</span>
          </Link>
        </div>

        {/* Right Form Column */}
        <div className="initiative-form-column">
          <div style={{ marginBottom: '28px' }}>
            <h1
              style={{
                fontSize: '1.85rem',
                fontWeight: 800,
                color: '#F8F7FF',
                marginBottom: '6px'
              }}
            >
              Initiative Details
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Fill in the information below to broadcast your campaign across the network.
            </p>
          </div>

          <form onSubmit={handleCreate} noValidate>
            {/* Title */}
            <div className="form-group">
              <label className="form-label" htmlFor="init-title">
                Initiative Title
              </label>
              <div className="input-wrapper">
                <FiFileText className="input-icon-left" />
                <input
                  id="init-title"
                  type="text"
                  className={`form-input has-icon-left ${errors.title ? 'is-error' : ''}`}
                  placeholder="e.g. Solar Water Purification for 400 Families"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) setErrors({ ...errors, title: null });
                  }}
                  required
                />
              </div>
              {errors.title && (
                <div className="form-error">
                  <FiAlertCircle size={14} />
                  <span>{errors.title}</span>
                </div>
              )}
            </div>

            {/* Category & Budget Target (Row) */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="init-category">
                  Impact Category
                </label>
                <div className="input-wrapper">
                  <FiTag className="input-icon-left" />
                  <select
                    id="init-category"
                    className="form-select has-icon-left"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Clean Water">Clean Water</option>
                    <option value="Education">Education</option>
                    <option value="Environment">Environment</option>
                    <option value="Health">Healthcare & Relief</option>
                    <option value="Community">Community Development</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="init-value">
                  Funding Target ($ USD)
                </label>
                <div className="input-wrapper">
                  <FiDollarSign className="input-icon-left" />
                  <input
                    id="init-value"
                    type="number"
                    min="1"
                    step="any"
                    className={`form-input has-icon-left ${errors.value ? 'is-error' : ''}`}
                    placeholder="e.g. 3500"
                    value={value}
                    onChange={(e) => {
                      setValue(e.target.value);
                      if (errors.value) setErrors({ ...errors, value: null });
                    }}
                    required
                  />
                </div>
                {errors.value && (
                  <div className="form-error">
                    <FiAlertCircle size={14} />
                    <span>{errors.value}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label" htmlFor="init-desc">
                Description & Implementation Plan
              </label>
              <textarea
                id="init-desc"
                className={`form-textarea ${errors.description ? 'is-error' : ''}`}
                placeholder="Explain the local community need, expected tangible impact, how funds will be deployed, and key milestones..."
                rows={5}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (errors.description) setErrors({ ...errors, description: null });
                }}
                required
              />
              {errors.description && (
                <div className="form-error">
                  <FiAlertCircle size={14} />
                  <span>{errors.description}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '14px', marginTop: '16px' }}>
              <Link to="/dashboard" className="btn btn-glass btn-lg" style={{ flex: 1 }}>
                Cancel
              </Link>
              <button
                type="submit"
                className="btn btn-aurora btn-lg"
                disabled={loading}
                style={{ flex: 2 }}
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    <span>Publishing Initiative...</span>
                  </>
                ) : (
                  <>
                    <FiPlus size={18} />
                    <span>Publish Initiative</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
