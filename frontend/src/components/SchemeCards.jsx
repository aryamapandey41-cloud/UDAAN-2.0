import React, { useState, useEffect } from 'react';
import { getSchemes } from '../services/api';

export default function SchemeCards({ onSelectScheme }) {
  const [schemes, setSchemes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalScheme, setActiveModalScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const categories = [
    'All',
    'Financial Savings & Education',
    'Cash Benefit & Scholarship',
    'Higher Education & Engineering',
    'Health & Skill Empowerment'
  ];

  useEffect(() => {
    async function fetchSchemesData() {
      setLoading(true);
      setError('');
      try {
        const data = await getSchemes();
        setSchemes(data);
      } catch (err) {
        setError(err.message || 'Failed to load government schemes from backend.');
      } finally {
        setLoading(false);
      }
    }
    fetchSchemesData();
  }, []);

  const filteredSchemes = selectedCategory === 'All'
    ? schemes
    : schemes.filter(s => s.category === selectedCategory);

  return (
    <section className="portal-schemes-section" id="schemes">
      <div className="container">
        <div className="section-header-portal">
          <h2 className="section-title-portal">Explore Government Schemes</h2>
          <p className="section-subtitle-portal">Comprehensive directory of verified welfare programs, grants, and savings schemes.</p>
        </div>

        {/* Category Filter Bar */}
        <div className="portal-filter-bar">
          <span className="filter-label-text">Category Filter:</span>
          <div className="filter-chips-list">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                type="button"
                className={`portal-filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="portal-results-counter">
          <span>Showing <strong>{filteredSchemes.length}</strong> government schemes</span>
        </div>

        {error && (
          <div className="portal-alert-box error" style={{ marginBottom: '20px' }}>
            ⚠️ {error}
          </div>
        )}

        {loading ? (
          <div className="portal-loading-row" style={{ padding: '40px 0', textAlign: 'center' }}>
            <span className="loading-spinner" style={{ marginRight: '8px' }}></span>
            <span>Loading scheme records...</span>
          </div>
        ) : (
          <div className="portal-schemes-grid">
            {filteredSchemes.length === 0 ? (
              <div className="portal-empty-card" style={{ gridColumn: '1 / -1', padding: '32px', textAlign: 'center' }}>
                <p>No government schemes found under this category.</p>
              </div>
            ) : (
              filteredSchemes.map((scheme) => (
                <div key={scheme.id || scheme.scheme_id} className="portal-scheme-card animate-fade">
                  <div className="scheme-card-header">
                    <span className="scheme-category-badge">{scheme.category}</span>
                    <span className="scheme-tag-badge">{scheme.tag || 'Public Scheme'}</span>
                  </div>

                  <h3 className="portal-scheme-name">{scheme.name}</h3>

                  <div className="scheme-details-table">
                    <div className="detail-row">
                      <span className="detail-key">Target Audience:</span>
                      <span className="detail-val">{scheme.target_audience || scheme.targetAudience}</span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-key">Key Benefit:</span>
                      <span className="detail-val">{scheme.benefit}</span>
                    </div>
                  </div>

                  <p className="portal-scheme-desc">{scheme.description}</p>

                  <div className="portal-card-footer">
                    <button 
                      type="button"
                      className="btn-portal-card-action secondary"
                      onClick={() => setActiveModalScheme(scheme)}
                    >
                      View Details
                    </button>
                    <button 
                      type="button"
                      className="btn-portal-card-action primary"
                      onClick={() => onSelectScheme && onSelectScheme(scheme.name)}
                    >
                      Ask Udaan →
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Scheme Detail Modal */}
        {activeModalScheme && (
          <div className="portal-modal-backdrop" onClick={() => setActiveModalScheme(null)}>
            <div className="portal-modal-card animate-fade" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <span className="modal-category">{activeModalScheme.category}</span>
                  <h2 className="modal-title">{activeModalScheme.name}</h2>
                  <span className="modal-subtitle">Official Government Scheme Listing</span>
                </div>
                <button type="button" className="btn-modal-close" onClick={() => setActiveModalScheme(null)}>✕</button>
              </div>

              <div className="modal-body">
                <div className="modal-section">
                  <h4>📋 Overview</h4>
                  <p>{activeModalScheme.description}</p>
                </div>

                <div className="modal-section">
                  <h4>💡 Key Benefits</h4>
                  <p>{activeModalScheme.benefit}</p>
                </div>

                <div className="modal-section">
                  <h4>🎯 Eligibility Summary</h4>
                  <p><strong>Target Group:</strong> {activeModalScheme.target_audience || activeModalScheme.targetAudience}</p>
                  <p><strong>Family Income:</strong> BPL and low-to-middle income households as per scheme rules.</p>
                </div>

                <div className="modal-section">
                  <h4>📄 Required Documents</h4>
                  <ul className="modal-bullet-list">
                    <li>Identity Proof (Aadhaar Card / Voter ID)</li>
                    <li>Address & Income Certificate</li>
                    <li>Birth Certificate of Girl Child (where applicable)</li>
                    <li>Bank Account details linked with Aadhaar</li>
                  </ul>
                </div>

                <div className="modal-section">
                  <h4>🏛️ Official Source & Application Notes</h4>
                  <p className="modal-disclaimer-note">
                    📌 <em>Informational listing based on official PDF documentation. Please consult the issuing government department for final submission guidelines.</em>
                  </p>
                </div>
              </div>

              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn-modal-secondary"
                  onClick={() => setActiveModalScheme(null)}
                >
                  Close
                </button>
                <button 
                  type="button" 
                  className="btn-modal-primary"
                  onClick={() => {
                    const schemeName = activeModalScheme.name;
                    setActiveModalScheme(null);
                    if (onSelectScheme) onSelectScheme(schemeName);
                  }}
                >
                  Ask Udaan About This Scheme →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
