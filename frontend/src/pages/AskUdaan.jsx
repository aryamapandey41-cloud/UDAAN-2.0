import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { querySchemes } from '../services/api';
import ChatMessage from '../components/ChatMessage';

export default function AskUdaan({ onOpenAuth }) {
  const { token, isAuthenticated } = useAuth();
  const [language, setLanguage] = useState('English');
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const initialWelcomeMessage = {
    role: 'assistant',
    content: "Welcome to Udaan 2.0 AI Assistant. Ask questions about government schemes, scholarships, financial assistance, and welfare programs for women and students. All answers are grounded in official scheme documentation.",
    sources: [],
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  const [messages, setMessages] = useState([initialWelcomeMessage]);

  const chatMessagesRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  useEffect(() => {
    if (isAuthenticated && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAuthenticated]);

  const handleSend = async (questionToSend) => {
    const queryText = (questionToSend || question).trim();
    if (!queryText) {
      setError('Please enter a question about government schemes.');
      return;
    }

    if (!isAuthenticated) {
      setError('Please sign in to submit a query to Udaan.');
      return;
    }

    setError('');
    setLoading(true);

    const userMessage = {
      role: 'user',
      content: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!questionToSend) setQuestion('');

    try {
      const response = await querySchemes(queryText, language, token);
      
      const assistantMessage = {
        role: 'assistant',
        content: response.answer,
        sources: response.sources || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      setError(err.message || 'An error occurred while retrieving answer from scheme documents.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    handleSend();
  };

  const handleClearChat = () => {
    setMessages([initialWelcomeMessage]);
    setError('');
    setQuestion('');
    if (inputRef.current) inputRef.current.focus();
  };

  const sampleQueries = [
    "What government schemes are available for girl education?",
    "Which scholarships can I apply for post 10th?",
    "How does Sukanya Samriddhi Yojana work?"
  ];

  return (
    <section className="portal-ask-udaan-section" id="ask-udaan">
      <div className="container">
        <div className="portal-breadcrumb">
          <a href="/" onClick={(e) => { e.preventDefault(); }}>Home</a>
          <span>&gt;</span>
          <span>Ask Udaan</span>
        </div>

        <div className="section-header-portal">
          <h2 className="section-title-portal">Ask Udaan — AI Scheme Assistant</h2>
          <p className="section-subtitle-portal">
            Ask questions about government schemes, eligibility guidelines, and welfare benefits.
          </p>
        </div>

        <div className="portal-chat-panel">
          {/* Panel Header */}
          <div className="chat-panel-header">
            <div className="panel-header-left">
              <span className="panel-brand-icon">🕊️</span>
              <div>
                <h3 className="panel-brand-title">UDAAN 2.0 Assistant</h3>
                <span className="panel-brand-sub">Grounded Document Q&A Service</span>
              </div>
            </div>

            <div className="panel-header-right">
              <div className="portal-lang-select-group">
                <label className="lang-label">Language:</label>
                <button 
                  type="button" 
                  className={`lang-option ${language === 'English' ? 'active' : ''}`}
                  onClick={() => setLanguage('English')}
                >
                  English
                </button>
                <button 
                  type="button" 
                  className={`lang-option ${language === 'Hindi' ? 'active' : ''}`}
                  onClick={() => setLanguage('Hindi')}
                >
                  हिंदी
                </button>
              </div>

              <button 
                type="button" 
                className="btn-clear-chat"
                onClick={handleClearChat}
                title="Reset conversation"
              >
                Clear Chat
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="portal-chat-messages" ref={chatMessagesRef}>
            {messages.map((msg, index) => (
              <ChatMessage key={index} message={msg} />
            ))}

            {loading && (
              <div className="chat-message-bubble assistant loading-bubble animate-fade">
                <div className="message-header">
                  <span className="message-avatar">🕊️</span>
                  <span className="message-author">Udaan Assistant</span>
                </div>
                <div className="loading-status-content">
                  <span className="loading-spinner"></span>
                  <span>Searching official government scheme documents...</span>
                </div>
              </div>
            )}

            {!isAuthenticated && (
              <div className="portal-alert-box warning" style={{ margin: '16px 0' }}>
                <span>🔒 <strong>Authentication Required:</strong> Please sign in to submit queries and view grounded RAG scheme answers.</span>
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
          </div>

          {error && (
            <div className="portal-alert-box error" style={{ margin: '12px 16px' }}>
              ⚠️ {error}
            </div>
          )}

          {/* Suggested Prompts */}
          <div className="portal-sample-queries">
            <span className="sample-label">Sample Questions:</span>
            <div className="sample-chips-wrapper">
              {sampleQueries.map((queryText, idx) => (
                <button 
                  key={idx}
                  type="button"
                  className="sample-query-btn"
                  onClick={() => {
                    if (!isAuthenticated) {
                      onOpenAuth();
                    } else {
                      setQuestion(queryText);
                      handleSend(queryText);
                    }
                  }}
                  disabled={loading}
                >
                  {queryText}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <form className="portal-chat-input-bar" onSubmit={handleSubmit}>
            <input 
              ref={inputRef}
              type="text" 
              className="portal-chat-input"
              placeholder={isAuthenticated ? "Ask about scholarships, eligibility, benefits..." : "Please sign in to ask a question..."}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={loading || !isAuthenticated}
            />
            <button 
              type="submit" 
              className="btn-portal-send"
              disabled={loading || !isAuthenticated}
            >
              {loading ? 'Searching...' : 'Send Query'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
