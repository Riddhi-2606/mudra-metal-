import React from 'react';
import './SectionHeading.css';

const SectionHeading = ({ title, subtitle, align = 'center' }) => {
  return (
    <div className={`section-heading align-${align}`}>
      <h2 className="heading-title">{title}</h2>
      {subtitle && <p className="heading-subtitle">{subtitle}</p>}
      <div className="heading-line"></div>
    </div>
  );
};

export default SectionHeading;
