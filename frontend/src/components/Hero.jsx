import React, { useState } from 'react';

export default function Hero({ onPrimaryCta, onSecondaryCta, onScholarshipCta }) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onPrimaryCta) {
      onPrimaryCta(searchQuery);
    }
  };

  return (
    <section className="portal-hero-section" id="main-content">
      <div className="container">
        <div className="portal-hero-card">
          <h1 className="portal-hero-heading">
            Find Government Schemes You May Be Eligible For
          </h1>

          <p className="portal-hero-subheading">
            Discover scholarships, financial assistance and welfare schemes from verified government sources.
          </p>

          {/* Search Box */}
          <form className="portal-search-form" onSubmit={handleSearchSubmit}>
            <div className="portal-search-wrapper">
              <span className="search-symbol">🔍</span>
              <input 
                type="text" 
                className="portal-search-input"
                placeholder="Search schemes, scholarships or benefits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-portal-search">
              Search
            </button>
          </form>

          {/* 3 Quick Action Service Buttons */}
          <div className="portal-quick-actions-bar">
            <button 
              type="button" 
              className="quick-action-btn"
              onClick={() => onPrimaryCta && onPrimaryCta('schemes')}
            >
              <span className="action-icon">📚</span>
              <span>Explore Schemes</span>
            </button>

            <button 
              type="button" 
              className="quick-action-btn"
              onClick={onSecondaryCta}
            >
              <span className="action-icon">🎯</span>
              <span>Check Eligibility</span>
            </button>

            <button
              type="button"
              className="quick-action-btn"
              onClick={onScholarshipCta}
            >
              <span className="action-icon">🎓</span>
              <span>Scholarship Finder</span>
            </button>

            <button 
              type="button" 
              className="quick-action-btn primary"
              onClick={() => onPrimaryCta && onPrimaryCta('ask-udaan')}
            >
              <span className="action-icon">💬</span>
              <span>Ask Udaan</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
