import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ currentPath, navigate, onOpenAuth }) {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('English');

  const isLinkActive = (path) => {
    if (path === '/' && (currentPath === '/' || currentPath === '' || currentPath === '/home')) return true;
    return currentPath === path;
  };

  const handleNavClick = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const handleSkipToContent = (e) => {
    e.preventDefault();
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.tabIndex = -1;
      mainEl.focus();
      mainEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="portal-header-wrapper">
      {/* Top Utility Bar */}
      <div className="portal-top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <span className="top-bar-badge">PUBLIC SERVICE PORTAL</span>
            <a href="#main-content" className="top-bar-skip" onClick={handleSkipToContent}>
              Skip to Main Content
            </a>
            <span className="top-bar-sep">|</span>
            <span className="top-bar-identity">UDAAN 2.0 • Scheme Assistance</span>
          </div>

          <div className="top-bar-right">
            <span className="top-bar-link">Accessibility</span>
            <span className="top-bar-sep">|</span>
            <button 
              type="button" 
              className={`top-bar-lang-btn ${language === 'English' ? 'active' : ''}`}
              onClick={() => setLanguage('English')}
            >
              English
            </button>
            <span className="top-bar-sep">/</span>
            <button 
              type="button" 
              className={`top-bar-lang-btn ${language === 'Hindi' ? 'active' : ''}`}
              onClick={() => setLanguage('Hindi')}
            >
              हिंदी
            </button>
            <span className="top-bar-sep">|</span>
            <span className="top-bar-link">Help</span>
            <span className="top-bar-sep">|</span>
            <span className="top-bar-link">Contact</span>
          </div>
        </div>
      </div>

      {/* Main Header / Navbar */}
      <div className="portal-main-navbar">
        <div className="container navbar-inner">
          <a 
            href="/" 
            className="portal-brand-logo"
            onClick={(e) => { e.preventDefault(); handleNavClick('/'); }}
          >
            <span className="portal-logo-emblem">🕊️</span>
            <div className="portal-logo-text-group">
              <span className="portal-logo-title">UDAAN 2.0</span>
              <span className="portal-logo-sub">Government Scheme Discovery & Assistance Portal</span>
            </div>
          </a>

          <button 
            type="button" 
            className="portal-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? '✕' : '☰ Navigation'}
          </button>

          <nav className={`portal-nav-menu ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <button 
              type="button"
              className={`portal-nav-item ${isLinkActive('/') ? 'active' : ''}`}
              onClick={() => handleNavClick('/')}
            >
              Home
            </button>
            <button 
              type="button"
              className={`portal-nav-item ${isLinkActive('/schemes') ? 'active' : ''}`}
              onClick={() => handleNavClick('/schemes')}
            >
              Schemes
            </button>
            <button 
              type="button"
              className={`portal-nav-item ${isLinkActive('/eligibility') ? 'active' : ''}`}
              onClick={() => handleNavClick('/eligibility')}
            >
              Eligibility Check
            </button>
            <button
              type="button"
              className={`portal-nav-item ${isLinkActive('/scholarship-finder') ? 'active' : ''}`}
              onClick={() => handleNavClick('/scholarship-finder')}
            >
              🎓 Scholarship Finder
            </button>
            <button 
              type="button"
              className={`portal-nav-item ${isLinkActive('/ask-udaan') ? 'active' : ''}`}
              onClick={() => handleNavClick('/ask-udaan')}
            >
              Ask Udaan
            </button>
          </nav>

          <div className="portal-nav-actions">
            {isAuthenticated ? (
              <div className="portal-user-bar">
                <span className="portal-user-pill">
                  <span className="user-icon">👤</span>
                  <span className="user-name-text">{user}</span>
                </span>
                <button 
                  type="button"
                  className="btn-portal-logout"
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                type="button"
                className="btn-portal-signin"
                onClick={onOpenAuth}
              >
                Sign In / Register
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
