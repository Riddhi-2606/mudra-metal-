import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Scale, Info, ZoomIn } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './ProductCard.css';

const ProductCard = ({ product, onImageClick }) => {
  const { addToInquiry, addToCompare, compareItems } = useAppContext();

  const handleCompare = (e) => {
    e.preventDefault();
    addToCompare(product);
  };

  const handleInquiry = (e) => {
    e.preventDefault();
    addToInquiry(product);
    alert(`${product.code} added to inquiry!`);
  };

  const isCompared = compareItems.some(item => item.id === product.id);

  return (
    <Link to={`/products/${product.id}`} className="product-card glass-card">
      <div className="card-image-wrapper">
        <div className="card-image-inner">
          <div className="blueprint-overlay"></div>
          {product.image ? (
            <img 
              src={product.image} 
              alt={product.code} 
              className="real-product-image"
              onClick={onImageClick}
              onError={(e) => {
                // If the user hasn't added the image yet, fallback to a placeholder text
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div className="image-placeholder" style={{ display: product.image ? 'none' : 'flex' }}>
            <span>Profile Diagram Area</span>
            <small className="placeholder-hint">Add {product.id}.png to /images/profiles/</small>
          </div>
          {product.label && (
            <div className="product-label">{product.label}</div>
          )}
          <button className="zoom-btn icon-btn" onClick={onImageClick} title="View Blueprint">
            <ZoomIn size={18} />
          </button>
        </div>
        
        <div className="card-actions-overlay">
          <button 
            className="icon-btn" 
            onClick={handleInquiry}
            title="Add to Inquiry"
          >
            <ShoppingCart size={18} />
          </button>
          <button 
            className={`icon-btn ${isCompared ? 'active' : ''}`} 
            onClick={handleCompare}
            title="Compare"
          >
            <Scale size={18} />
          </button>
        </div>
      </div>
      
      <div className="card-content">
        <div className="card-badge">{product.series}</div>
        <h3 className="card-title">{product.code}</h3>
        
        <div className="card-specs">
          <div className="spec-item">
            <span className="spec-label">Weight</span>
            <span className="spec-value">{product.weight.toFixed(3)} kg</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Size</span>
            <span className="spec-value">{product.width}x{product.height || product.width}</span>
          </div>
        </div>

        <div className="card-footer">
          <span className="view-details">
            <Info size={16} /> Details
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
