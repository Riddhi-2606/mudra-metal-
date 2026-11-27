import React from 'react';
import './ProductDrawing.css';

const ProductDrawing = ({ product, isLarge = false }) => {
  // We use CSS and SVGs to generate technical profile representations
  
  // Choose a base shape depending on the series or name
  const series = product.series.toLowerCase();
  
  let drawType = 'default';
  if (series.includes('domal')) drawType = 'domal';
  else if (series.includes('openable')) drawType = 'openable';
  else if (series.includes('gulf') || series.includes('track')) drawType = 'track';
  else if (series.includes('railing')) drawType = 'railing';

  return (
    <div className={`product-drawing-container ${isLarge ? 'large' : ''}`}>
      <div className="drawing-grid"></div>
      <div className="drawing-content">
        {drawType === 'domal' && (
          <svg viewBox="0 0 100 100" className="tech-svg">
            <path d="M20,80 L80,80 L80,60 L60,60 L60,20 L40,20 L40,60 L20,60 Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="20" y1="80" x2="80" y2="80" stroke="var(--color-secondary)" strokeWidth="4" />
          </svg>
        )}
        {drawType === 'openable' && (
          <svg viewBox="0 0 100 100" className="tech-svg">
            <rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="35" y="35" width="30" height="30" fill="none" stroke="var(--color-secondary)" strokeWidth="2" />
            <line x1="25" y1="25" x2="35" y2="35" stroke="currentColor" strokeWidth="1" />
            <line x1="75" y1="25" x2="65" y2="35" stroke="currentColor" strokeWidth="1" />
            <line x1="25" y1="75" x2="35" y2="65" stroke="currentColor" strokeWidth="1" />
            <line x1="75" y1="75" x2="65" y2="65" stroke="currentColor" strokeWidth="1" />
          </svg>
        )}
        {drawType === 'track' && (
          <svg viewBox="0 0 100 100" className="tech-svg">
            <path d="M10,80 L90,80 L90,70 L70,70 L70,30 L60,30 L60,70 L40,70 L40,30 L30,30 L30,70 L10,70 Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M60,30 A5,5 0 0,0 70,30" fill="none" stroke="var(--color-secondary)" strokeWidth="2" />
            <path d="M30,30 A5,5 0 0,0 40,30" fill="none" stroke="var(--color-secondary)" strokeWidth="2" />
          </svg>
        )}
        {drawType === 'railing' && (
          <svg viewBox="0 0 100 100" className="tech-svg">
            <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="var(--color-secondary)" strokeWidth="1" />
          </svg>
        )}
        {drawType === 'default' && (
          <svg viewBox="0 0 100 100" className="tech-svg">
            <rect x="20" y="20" width="60" height="60" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="2" strokeDasharray="4" />
            <line x1="50" y1="20" x2="50" y2="80" stroke="currentColor" strokeWidth="2" strokeDasharray="4" />
          </svg>
        )}
      </div>
      
      {/* Dimension overlays */}
      <div className="dim-label dim-w">{product.width}mm</div>
      {product.height && <div className="dim-label dim-h">{product.height}mm</div>}
      <div className="dim-label dim-t">{product.thickness}mm</div>
    </div>
  );
};

export default ProductDrawing;
