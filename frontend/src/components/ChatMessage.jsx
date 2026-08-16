import React from 'react';
import SourceCard from './SourceCard';

export default function ChatMessage({ message }) {
  const { role, content, sources, timestamp } = message;
  const isAssistant = role === 'assistant';

  return (
    <div className={`chat-message-bubble ${role} animate-fade`}>
      <div className="message-header">
        <span className="message-avatar">{isAssistant ? '🕊️' : '👤'}</span>
        <span className="message-author">{isAssistant ? 'Udaan Scheme Assistant' : 'You'}</span>
        {timestamp && <span className="message-time">{timestamp}</span>}
      </div>
      <div className="message-content">
        {content}
      </div>
      {isAssistant && sources && sources.length > 0 && (
        <SourceCard sources={sources} />
      )}
    </div>
  );
}
