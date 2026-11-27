import React from 'react';
import { Scale, X, ShoppingCart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import SectionHeading from '../components/SectionHeading';
import EmptyState from '../components/EmptyState';
import ProductDrawing from '../components/ProductDrawing';
import Button from '../components/Button';
import './Compare.css';

const Compare = () => {
  const { compareItems, removeFromCompare, clearCompare, addToInquiry } = useAppContext();

  if (compareItems.length === 0) {
    return (
      <div className="compare-page section">
        <div className="container">
          <SectionHeading title="Compare Products" />
          <EmptyState 
            icon={<Scale size={40} />}
            title="No products to compare"
            message="You haven't selected any products to compare. Go to the catalogue and select up to 3 products."
            actionText="Go to Catalogue"
            actionLink="/products"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="compare-page section animate-fade-in">
      <div className="container">
        <div className="compare-header">
          <SectionHeading title="Compare Profiles" align="left" />
          <Button variant="outline" onClick={clearCompare}>Clear All</Button>
        </div>

        <div className="compare-grid" style={{ gridTemplateColumns: `repeat(${compareItems.length}, 1fr)` }}>
          {compareItems.map(item => (
            <div key={item.id} className="compare-column glass-card">
              <button 
                className="remove-btn" 
                onClick={() => removeFromCompare(item.id)}
                title="Remove from comparison"
              >
                <X size={16} />
              </button>
              
              <div className="compare-visual">
                <ProductDrawing product={item} />
              </div>
              
              <div className="compare-info">
                <div className="compare-badge">{item.series}</div>
                <h3 className="compare-title">{item.code}</h3>
                
                <ul className="compare-specs">
                  <li>
                    <span className="spec-label">Weight</span>
                    <span className="spec-value highlight">{item.weight.toFixed(3)} kg</span>
                  </li>
                  <li>
                    <span className="spec-label">Width</span>
                    <span className="spec-value">{item.width} mm</span>
                  </li>
                  <li>
                    <span className="spec-label">Height</span>
                    <span className="spec-value">{item.height || '-'} mm</span>
                  </li>
                  <li>
                    <span className="spec-label">Thickness</span>
                    <span className="spec-value">{item.thickness} mm</span>
                  </li>
                  <li>
                    <span className="spec-label">Length</span>
                    <span className="spec-value">{item.length || '12FT'}</span>
                  </li>
                </ul>

                <Button 
                  className="w-100 mt-auto" 
                  icon={<ShoppingCart size={18} />}
                  onClick={() => {
                    addToInquiry(item);
                    alert(`${item.code} added to inquiry!`);
                  }}
                >
                  Add
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Compare;
