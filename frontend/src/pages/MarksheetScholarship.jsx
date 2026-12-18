import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { checkMarksheetScholarships } from '../services/api';
import SourceCard from '../components/SourceCard';

const BOARDS = ['CBSE', 'ICSE', 'State Board', 'NIOS', 'Other'];
const STREAMS = ['Science', 'Commerce', 'Arts / Humanities', 'Vocational'];
const INCOME_BRACKETS = [
  'Less than Rs 1 lakh',
  'Rs 1-2 lakh',
  'Rs 2-4 lakh',
  'Rs 4-8 lakh',
  'More than Rs 8 lakh',
];
const STATES = [
  'All India / Central',
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry',
];

export default function MarksheetScholarship({ onOpenAuth }) {
  const { token, isAuthenticated } = useAuth();

  // Form state
  const [classLevel, setClassLevel] = useState('10th');
  const [percentage, setPercentage] = useState('');
  const [board, setBoard] = useState('CBSE');
  const [stream, setStream] = useState('');
  const [income, setIncome] = useState('');
  const [state, setState] = useState('All India / Central');
  const [language, setLanguage] = useState('English');

  // File preview state (purely cosmetic — we extract the user-entered %)
  const [fileName, setFileName] = useState('');
  const fileRef = useRef(null);

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  // ── percentage validation ──────────────────────────────────────
  const pct = parseFloat(percentage);
  const percentageValid = percentage !== '' && !isNaN(pct) && pct >= 0 && pct <= 100;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      setError('Please sign in to use the Scholarship Finder.');
      return;
    }
    if (!percentageValid) {
      setError('Please enter a valid percentage between 0 and 100.');
      return;
    }

    setError('');
    setResult(null);
    setLoading(true);

    try {
      const res = await checkMarksheetScholarships(
        {
          classLevel,
          percentage: pct,
          board,
          stream: classLevel === '12th' ? stream : undefined,
          income: income || undefined,
          state: state !== 'All India / Central' ? state : undefined,
          language,
        },
        token
      );
      setResult(res);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError('');
    setPercentage('');
    setFileName('');
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <section className="portal-eligibility-section" id="marksheet-scholarship">
      <div className="container">
        {/* Breadcrumb */}
        <div className="portal-breadcrumb">
          <a href="/" onClick={(e) => e.preventDefault()}>Home</a>
          <span>&gt;</span>
          <span>Marksheet Scholarship Finder</span>
        </div>

        {/* Page header */}
        <div className="section-header-portal">
          <h2 className="section-title-portal">🎓 Scholarship Finder via Marksheet</h2>
          <p className="section-subtitle-portal">
            Upload or enter your Class 10 / Class 12 marks and instantly discover
            scholarships and government schemes you may be eligible for.
          </p>
        </div>

        <div className="portal-multi-step-form-card">
          <form className="portal-form-wrapper" onSubmit={handleSubmit}>

            {/* ── STEP 1: Marksheet Details ───────────────────── */}
            <div className="form-step-section">
              <div className="step-header-bar">
                <span className="step-tag">STEP 1</span>
                <h4>Marksheet Details</h4>
              </div>

              {/* Upload area (cosmetic — user still types %) */}
              <div className="marksheet-upload-area" onClick={() => fileRef.current?.click()}>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                />
                <div className="upload-icon">📄</div>
                {fileName ? (
                  <p className="upload-filename">{fileName}</p>
                ) : (
                  <>
                    <p className="upload-hint-primary">Click to upload your marksheet</p>
                    <p className="upload-hint-secondary">PDF, JPG or PNG accepted (optional — for your reference)</p>
                  </>
                )}
              </div>

              <div className="portal-form-grid" style={{ marginTop: '20px' }}>
                {/* Class level */}
                <div className="portal-field-group">
                  <label className="portal-label">Class Level <span className="required-star">*</span></label>
                  <div className="toggle-pill-group">
                    {['10th', '12th'].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        className={`toggle-pill ${classLevel === lvl ? 'active' : ''}`}
                        onClick={() => { setClassLevel(lvl); setStream(''); }}
                        disabled={loading}
                      >
                        Class {lvl}
                      </button>
                    ))}
                  </div>
                  <span className="portal-help-text">Select the class whose marksheet you are uploading.</span>
                </div>

                {/* Percentage */}
                <div className="portal-field-group">
                  <label className="portal-label">Aggregate Percentage (%) <span className="required-star">*</span></label>
                  <input
                    type="number"
                    className={`portal-input ${percentage && !percentageValid ? 'input-error' : ''}`}
                    placeholder="e.g. 85.4"
                    min="0"
                    max="100"
                    step="0.01"
                    value={percentage}
                    onChange={(e) => setPercentage(e.target.value)}
                    disabled={loading}
                  />
                  {percentage && !percentageValid && (
                    <span className="portal-help-text" style={{ color: 'var(--error-color, #dc2626)' }}>
                      Enter a value between 0 and 100.
                    </span>
                  )}
                  {percentageValid && (
                    <span className="portal-help-text">
                      ✅ {pct >= 75 ? 'High scorer — many merit scholarships likely apply.' :
                          pct >= 60 ? 'Good score — several merit-cum-means scholarships may apply.' :
                          'Some need-based scholarships do not have a minimum marks requirement.'}
                    </span>
                  )}
                </div>

                {/* Board */}
                <div className="portal-field-group">
                  <label className="portal-label">Board</label>
                  <select
                    className="portal-select"
                    value={board}
                    onChange={(e) => setBoard(e.target.value)}
                    disabled={loading}
                  >
                    {BOARDS.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <span className="portal-help-text">The board you appeared under.</span>
                </div>

                {/* Stream — only for Class 12 */}
                {classLevel === '12th' && (
                  <div className="portal-field-group">
                    <label className="portal-label">Stream</label>
                    <select
                      className="portal-select"
                      value={stream}
                      onChange={(e) => setStream(e.target.value)}
                      disabled={loading}
                    >
                      <option value="">Select stream</option>
                      {STREAMS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <span className="portal-help-text">Some scholarships are stream-specific.</span>
                  </div>
                )}
              </div>
            </div>

            {/* ── STEP 2: Additional Filters ──────────────────── */}
            <div className="form-step-section">
              <div className="step-header-bar">
                <span className="step-tag">STEP 2</span>
                <h4>Additional Filters <span style={{ fontWeight: 400, fontSize: '13px', color: '#64748b' }}>(optional — improves results)</span></h4>
              </div>

              <div className="portal-form-grid">
                {/* Income */}
                <div className="portal-field-group">
                  <label className="portal-label">Family Annual Income</label>
                  <select
                    className="portal-select"
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                    disabled={loading}
                  >
                    <option value="">Not specified</option>
                    {INCOME_BRACKETS.map((i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                  <span className="portal-help-text">Needed for means-tested / merit-cum-means scholarships.</span>
                </div>

                {/* State */}
                <div className="portal-field-group">
                  <label className="portal-label">State / Union Territory</label>
                  <select
                    className="portal-select"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    disabled={loading}
                  >
                    {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <span className="portal-help-text">Include state-specific scholarships in results.</span>
                </div>

                {/* Language */}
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
                </div>
              </div>
            </div>

            {/* Auth warning */}
            {!isAuthenticated && (
              <div className="portal-alert-box warning" style={{ margin: '16px 0' }}>
                <span>🔒 <strong>Sign in required</strong> to find scholarships.</span>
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

            {/* Error */}
            {error && (
              <div className="portal-alert-box error" style={{ margin: '16px 0' }}>
                ⚠️ {error}
              </div>
            )}

            {/* Actions */}
            <div className="portal-form-actions">
              <button
                type="submit"
                className="btn-portal-submit-lg"
                disabled={loading || !isAuthenticated || !percentageValid}
              >
                {loading ? 'Finding Scholarships...' : '🔍 Find Scholarships'}
              </button>
              {result && (
                <button
                  type="button"
                  className="btn-portal-secondary"
                  onClick={handleReset}
                  style={{ marginLeft: '12px' }}
                >
                  Start Over
                </button>
              )}
            </div>
          </form>

          {/* ── Results panel ─────────────────────────────────── */}
          {result && (
            <div className="portal-result-panel animate-fade">
              <div className="result-header-bar">
                <span className="result-tag">SCHOLARSHIP RESULTS</span>
                <h3>Scholarships Matching Your Marks</h3>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>
                  Class {classLevel} · {pct}% · {board}{stream ? ` · ${stream}` : ''}
                  {income ? ` · ${income}` : ''}
                  {state !== 'All India / Central' ? ` · ${state}` : ''}
                </p>
              </div>

              <div className="result-body-text" style={{ whiteSpace: 'pre-line' }}>
                {result.answer || 'No matching scholarships found for the given criteria.'}
              </div>

              {result.sources && result.sources.length > 0 && (
                <div style={{ marginTop: '20px' }}>
                  <SourceCard sources={result.sources} />
                </div>
              )}

              <div className="result-official-disclaimer">
                📌 <strong>Official Note:</strong>{' '}
                <em>
                  Verify final eligibility criteria, required documents, and application
                  deadlines directly with the issuing authority or the National Scholarship
                  Portal (scholarships.gov.in).
                </em>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
