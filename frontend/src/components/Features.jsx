import React from 'react';

export default function Features({ navigate }) {
  const steps = [
    {
      number: "01",
      title: "Discover",
      desc: "Browse central and state welfare schemes for women and students grounded in official documentation."
    },
    {
      number: "02",
      title: "Check Eligibility",
      desc: "Match your age, household income, and education status against verified scheme eligibility criteria."
    },
    {
      number: "03",
      title: "Get Verified Information",
      desc: "Query the AI assistant to receive grounded answers with explicit PDF source citations."
    }
  ];

  return (
    <div className="portal-information-wrapper">
      {/* How Udaan Helps Section */}
      <section className="how-udaan-helps-section">
        <div className="container">
          <div className="section-header-portal">
            <h2 className="section-title-portal">How Udaan Helps</h2>
            <p className="section-subtitle-portal">Three simple steps to discover government benefits and scholarships</p>
          </div>

          <div className="steps-portal-grid">
            {steps.map((step, idx) => (
              <div key={idx} className="step-portal-card">
                <span className="step-number-badge">{step.number}</span>
                <h3 className="step-title-text">{step.title}</h3>
                <p className="step-desc-text">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Information You Can Trust Section */}
      <section className="trust-portal-section">
        <div className="container">
          <div className="trust-card-box">
            <div className="trust-content">
              <span className="trust-badge-label">OFFICIAL DOCUMENT GROUNDING</span>
              <h2 className="trust-title-text">Information You Can Trust</h2>
              <p className="trust-desc-text">
                Udaan 2.0 uses Retrieval-Augmented Generation (RAG) to pull answers directly from verified government policy documents and official scheme guidelines. Every generated response includes explicit citations of the underlying source documentation.
              </p>
            </div>
            <div className="trust-action">
              <button 
                type="button" 
                className="btn-trust-action"
                onClick={() => navigate && navigate('/ask-udaan')}
              >
                Ask AI Assistant →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
