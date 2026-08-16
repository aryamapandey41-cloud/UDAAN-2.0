import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { checkEligibility } from '../services/api';
import SourceCard from './SourceCard';

export default function EligibilityPreview({ onOpenAuth }) {
  const { token, isAuthenticated } = useAuth();
  const [income, setIncome] = useState('Rs 1-2 lakh');
  const [girlAge, setGirlAge] = useState('10-15 years');
  const [educationLevel, setEducationLevel] = useState('School (up to Class 10)');
  const [language, setLanguage] = useState('English');
  const [stateName, setStateName] = useState('All India / Central');
  const [studentStatus, setStudentStatus] = useState('Currently Enrolled');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setError('Please sign in to check scheme eligibility.');
      return;
    }

    setError('');
    setResult(null);
    setLoading(true);

    try {
      const res = await checkEligibility(income, girlAge, educationLevel, language, token);
      setResult(res);
    } catch (err) {
      setError(err.message || 'An error occurred while checking eligibility.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="portal-eligibility-section" id="eligibility">
      <div className="container">
        <div className="portal-breadcrumb">
          <a href="/" onClick={(e) => { e.preventDefault(); }}>Home</a>
          <span>&gt;</span>
          <span>Eligibility Check</span>
        </div>

        <div className="section-header-portal">
          <h2 className="section-title-portal">Check Your Eligibility</h2>
          <p className="section-subtitle-portal">
            Provide basic information to discover schemes that may match your profile.
          </p>
        </div>

        <div className="portal-multi-step-form-card">
          <form className="portal-form-wrapper" onSubmit={handleSubmit}>
            {/* STEP 1: Basic Information */}
            <div className="form-step-section">
              <div className="step-header-bar">
                <span className="step-tag">STEP 1</span>
                <h4>Basic Information</h4>
              </div>

              <div className="portal-form-grid">
                <div className="portal-field-group">
                  <label className="portal-label">Girl's Age</label>
                  <select 
                    className="portal-select" 
                    value={girlAge}
                    onChange={(e) => setGirlAge(e.target.value)}
                    disabled={loading}
                  >
                    <option value="Less than 5 years">Less than 5 years</option>
                    <option value="5-10 years">5-10 years</option>
                    <option value="10-15 years">10-15 years</option>
                    <option value="15-18 years">15-18 years</option>
                    <option value="18-21 years">18-21 years</option>
                    <option value="Above 21 years">Above 21 years</option>
                  </select>
                  <span className="portal-help-text">Select applicant's age bracket.</span>
                </div>

                <div className="portal-field-group">
                  <label className="portal-label">State / Union Territory</label>
                  <select 
                    className="portal-select" 
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    disabled={loading}
                  >
                    <option value="All India / Central">All India / Central Schemes</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="West Bengal">West Bengal</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Other State">Other State</option>
                  </select>
                  <span className="portal-help-text">Filter central or state-specific schemes.</span>
                </div>
              </div>
            </div>

            {/* STEP 2: Education */}
            <div className="form-step-section">
              <div className="step-header-bar">
                <span className="step-tag">STEP 2</span>
                <h4>Education & Student Status</h4>
              </div>

              <div className="portal-form-grid">
                <div className="portal-field-group">
                  <label className="portal-label">Education Level</label>
                  <select 
                    className="portal-select" 
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    disabled={loading}
                  >
                    <option value="Not applicable">Not applicable</option>
                    <option value="School (up to Class 10)">School (up to Class 10)</option>
                    <option value="Class 11-12">Class 11-12</option>
                    <option value="Undergraduate/Diploma">Undergraduate/Diploma</option>
                  </select>
                  <span className="portal-help-text">Select current stage of study.</span>
                </div>

                <div className="portal-field-group">
                  <label className="portal-label">Student Enrollment Status</label>
                  <select 
                    className="portal-select" 
                    value={studentStatus}
                    onChange={(e) => setStudentStatus(e.target.value)}
                    disabled={loading}
                  >
                    <option value="Currently Enrolled">Currently Enrolled in Recognized School/Institute</option>
                    <option value="Seeking Admission">Seeking Admission for Higher Education</option>
                    <option value="Not Enrolled">Not Enrolled</option>
                  </select>
                  <span className="portal-help-text">Select institutional enrollment status.</span>
                </div>
              </div>
            </div>

            {/* STEP 3: Family Information */}
            <div className="form-step-section">
              <div className="step-header-bar">
                <span className="step-tag">STEP 3</span>
                <h4>Family Financial Information</h4>
              </div>

              <div className="portal-form-grid">
                <div className="portal-field-group">
                  <label className="portal-label">Family Annual Income</label>
                  <select 
                    className="portal-select" 
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                    disabled={loading}
                  >
                    <option value="Less than Rs 1 lakh">Less than Rs 1 lakh</option>
                    <option value="Rs 1-2 lakh">Rs 1-2 lakh</option>
                    <option value="Rs 2-4 lakh">Rs 2-4 lakh</option>
                    <option value="Rs 4-8 lakh">Rs 4-8 lakh</option>
                    <option value="More than Rs 8 lakh">More than Rs 8 lakh</option>
                  </select>
                  <span className="portal-help-text">Total annual family income.</span>
                </div>

                <div className="portal-field-group">
                  <label className="portal-label">Response Language</label>
                  <select 
                    className="portal-select" 
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    disabled={loading}
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                  </select>
                  <span className="portal-help-text">Output language for scheme recommendations.</span>
                </div>
              </div>
            </div>

            {!isAuthenticated && (
              <div className="portal-alert-box warning" style={{ margin: '16px 0' }}>
                <span>🔒 <strong>Authentication Required:</strong> Please sign in to execute eligibility matching against scheme records.</span>
                <button 
                  type="button"
                  className="btn-portal-alert"
                  onClick={onOpenAuth}
                  style={{ marginLeft: '12px' }}
                >
                  Sign In / Register
                </button>
              </div>
            )}

            {error && (
              <div className="portal-alert-box error" style={{ margin: '16px 0' }}>
                ⚠️ {error}
              </div>
            )}

            <div className="portal-form-actions">
              <button 
                type="submit" 
                className="btn-portal-submit-lg"
                disabled={loading || !isAuthenticated}
              >
                {loading ? 'Checking Eligible Schemes...' : 'Check Eligible Schemes'}
              </button>
            </div>
          </form>

          {result && (
            <div className="portal-result-panel animate-fade">
              <div className="result-header-bar">
                <span className="result-tag">RESULT ANALYSIS</span>
                <h3>Potentially Relevant Schemes</h3>
              </div>

              <div className="result-body-text" style={{ whiteSpace: 'pre-line' }}>
                {result.answer || 'No matching schemes identified for the specified criteria.'}
              </div>

              {result.sources && result.sources.length > 0 && (
                <div style={{ marginTop: '20px' }}>
                  <SourceCard sources={result.sources} />
                </div>
              )}

              <div className="result-official-disclaimer">
                📌 <strong>Official Note:</strong> <em>Potentially eligible — verify final eligibility and document submission guidelines with the official issuing government authority.</em>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
