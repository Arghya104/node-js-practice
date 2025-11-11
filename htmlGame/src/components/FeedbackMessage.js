import React, { useState, useEffect } from 'react';
import './FeedbackMessage.css';

const FeedbackMessage = ({ message, type = 'info', onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        if (onClose) onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!visible || !message) return null;

  return (
    <div className={`feedback-message ${type}`}>
      <span className="feedback-icon">
        {type === 'success' && '✓'}
        {type === 'error' && '✗'}
        {type === 'info' && 'ℹ'}
      </span>
      <span className="feedback-text">{message}</span>
      <button className="feedback-close" onClick={() => {
        setVisible(false);
        if (onClose) onClose();
      }}>
        ×
      </button>
    </div>
  );
};

export default FeedbackMessage;

