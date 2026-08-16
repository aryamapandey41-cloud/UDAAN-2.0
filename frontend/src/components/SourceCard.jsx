import React, { useState } from 'react';

export default function SourceCard({ sources }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!sources || !Array.isArray(sources) || sources.length === 0) return null;

  return (
    <div className="message-sources-box">
      <button 
        className="sources-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        {isOpen 
          ? `▼ Hide Verified Source Citations (${sources.length})` 
          : `► View Verified Source Citations (${sources.length})`}
      </button>
      {isOpen && (
        <div className="sources-list animate-fade">
          {sources.map((src, idx) => (
            <div key={idx} className="source-item">
              <span className="source-badge">Source {idx + 1}</span>
              <p className="source-text">{src}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
