import React from 'react';
import './EmptyState.css';
import Button from './Button';

const EmptyState = ({ icon, title, message, actionText, actionLink }) => {
  return (
    <div className="empty-state glass-card">
      <div className="empty-icon">{icon}</div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-message">{message}</p>
      {actionText && actionLink && (
        <Button to={actionLink} variant="outline" className="empty-action">
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
