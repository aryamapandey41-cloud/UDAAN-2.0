import React from 'react';

export default function Footer({ navigate }) {
  return (
    <footer className="portal-footer-wrapper">
      <div className="container">
        <div className="portal-footer-main">
          {/* Column 1: Brand Info */}
          <div className="footer-col brand-col">
            <div className="footer-brand-title">
              <span className="brand-icon">🕊️</span>
              <span className="brand-text">UDAAN 2.0</span>
            </div>
            <p className="footer-brand-desc">
              AI-powered government scheme discovery assistant grounded in official guidelines and welfare documents.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links-list">
              <li><button type="button" onClick={() => navigate && navigate('/')}>Home</button></li>
              <li><button type="button" onClick={() => navigate && navigate('/schemes')}>Government Schemes</button></li>
              <li><button type="button" onClick={() => navigate && navigate('/eligibility')}>Eligibility Check</button></li>
              <li><button type="button" onClick={() => navigate && navigate('/ask-udaan')}>Ask Udaan AI</button></li>
            </ul>
          </div>

          {/* Column 3: Information */}
          <div className="footer-col">
            <h4 className="footer-heading">Information</h4>
            <ul className="footer-links-list">
              <li><button type="button" onClick={() => navigate && navigate('/schemes')}>Verified Sources</button></li>
              <li><button type="button" onClick={() => navigate && navigate('/')}>How It Works</button></li>
              <li><span>Privacy Policy</span></li>
              <li><span>Terms of Use</span></li>
            </ul>
          </div>

          {/* Column 4: Help */}
          <div className="footer-col">
            <h4 className="footer-heading">Help & Support</h4>
            <ul className="footer-links-list">
              <li><button type="button" onClick={() => navigate && navigate('/ask-udaan')}>Ask Question</button></li>
              <li><span>FAQ & Help Guide</span></li>
              <li><span>Bilingual Support</span></li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Banner */}
        <div className="portal-disclaimer-box">
          <p>
            📌 <strong>Disclaimer:</strong> UDAAN provides information based on available government scheme sources. Users should verify final eligibility and application requirements with the relevant official authority.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="portal-footer-bottom">
          <p>© {new Date().getFullYear()} UDAAN 2.0. All rights reserved. Information Assistant for Welfare Schemes.</p>
        </div>
      </div>
    </footer>
  );
}
