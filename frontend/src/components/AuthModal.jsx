import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose }) {
  const { login, register, loading, error, setError } = useAuth();
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [validationError, setValidationError] = useState('');

  if (!isOpen) return null;

  const validate = (cleanUsername, cleanPassword) => {
    setValidationError('');
    if (!cleanUsername) {
      setValidationError('Please enter your username.');
      return false;
    }
    if (!cleanPassword) {
      setValidationError('Please enter your password.');
      return false;
    }
    if (cleanUsername.length < 3) {
      setValidationError('Username must be at least 3 characters long.');
      return false;
    }
    if (cleanPassword.length < 4) {
      setValidationError('Password must be at least 4 characters long.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const cleanUsername = username.trim();
    const cleanPassword = password.trim();

    if (!validate(cleanUsername, cleanPassword)) return;

    try {
      if (isLoginTab) {
        await login(cleanUsername, cleanPassword);
        setUsername('');
        setPassword('');
        onClose();
      } else {
        await register(cleanUsername, cleanPassword);
        setSuccessMsg('Account created successfully! Please sign in with your credentials.');
        setIsLoginTab(true);
        setPassword('');
      }
    } catch (err) {
      // Error state handled in AuthContext
    }
  };

  const switchTab = (toLogin) => {
    setIsLoginTab(toLogin);
    setError('');
    setSuccessMsg('');
    setValidationError('');
  };

  return (
    <div className="portal-modal-backdrop" onClick={onClose}>
      <div className="auth-modal-card animate-fade" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} title="Close modal">×</button>

        <div className="auth-modal-header">
          <span className="auth-icon">🕊️</span>
          <h3>{isLoginTab ? 'Sign In to Udaan 2.0' : 'Create Your Udaan Account'}</h3>
          <p className="auth-modal-sub">
            {isLoginTab 
              ? 'Sign in to access AI scheme queries and eligibility matching' 
              : 'Register to start discovering government schemes and scholarships'}
          </p>
        </div>

        <div className="auth-modal-tabs">
          <button 
            type="button"
            className={`auth-tab-btn ${isLoginTab ? 'active' : ''}`}
            onClick={() => switchTab(true)}
          >
            Sign In
          </button>
          <button 
            type="button"
            className={`auth-tab-btn ${!isLoginTab ? 'active' : ''}`}
            onClick={() => switchTab(false)}
          >
            Create Account
          </button>
        </div>

        {successMsg && (
          <div className="portal-alert-box warning" style={{ margin: '12px 0', backgroundColor: '#ECFDF5', borderColor: '#A7F3D0', color: '#065F46' }}>
            ✓ {successMsg}
          </div>
        )}

        {(error || validationError) && (
          <div className="portal-alert-box error" style={{ margin: '12px 0' }}>
            ⚠️ {validationError || error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="input-label">Username</label>
            <input 
              type="text"
              className="auth-input"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="input-label">Password</label>
            <input 
              type="password"
              className="auth-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          <button type="submit" className="btn-auth-submit" disabled={loading}>
            {loading ? (
              <span className="spinner-label">
                <span className="loading-spinner"></span> Processing...
              </span>
            ) : (
              isLoginTab ? 'Sign In' : 'Register Account'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
