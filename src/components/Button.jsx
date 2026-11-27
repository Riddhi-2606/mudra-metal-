import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

const Button = ({ children, to, variant = 'primary', onClick, className = '', type = 'button', icon }) => {
  const baseClass = `btn btn-${variant} ${className}`;
  
  const content = (
    <>
      {icon && <span className="btn-icon">{icon}</span>}
      {children}
    </>
  );

  if (to) {
    return <Link to={to} className={baseClass}>{content}</Link>;
  }

  return (
    <button type={type} className={baseClass} onClick={onClick}>
      {content}
    </button>
  );
};

export default Button;
