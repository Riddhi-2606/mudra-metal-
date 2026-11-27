import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CategoryCard.css';

const CategoryCard = ({ title, delay }) => {
  return (
    <Link 
      to={`/products?series=${encodeURIComponent(title)}`} 
      className="category-card glass-card"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="category-content">
        <h3 className="category-title">{title}</h3>
        <div className="category-icon">
          <ArrowRight size={24} />
        </div>
      </div>
      <div className="category-bg-effect"></div>
    </Link>
  );
};

export default CategoryCard;
