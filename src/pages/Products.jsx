import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, ArrowUpDown, X } from 'lucide-react';
import { productsData, getCategories } from '../data/products';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import './Products.css';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSeries = searchParams.get('series') || '';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeries, setSelectedSeries] = useState(initialSeries);
  const [sortBy, setSortBy] = useState('default');
  
  // Lightbox state
  const [lightboxImage, setLightboxImage] = useState(null);
  
  const categories = getCategories();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (initialSeries) {
      setSelectedSeries(initialSeries);
    }
  }, [initialSeries]);

  const handleSeriesChange = (e) => {
    const value = e.target.value;
    setSelectedSeries(value);
    if (value) {
      setSearchParams({ series: value });
    } else {
      setSearchParams({});
    }
  };

  // Filter and sort products
  let filteredProducts = productsData.filter(product => {
    const matchesSearch = product.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeries = selectedSeries ? product.series === selectedSeries : true;
    return matchesSearch && matchesSeries;
  });

  if (sortBy === 'weight-asc') {
    filteredProducts.sort((a, b) => a.weight - b.weight);
  } else if (sortBy === 'weight-desc') {
    filteredProducts.sort((a, b) => b.weight - a.weight);
  } else if (sortBy === 'thick-asc') {
    filteredProducts.sort((a, b) => a.thickness - b.thickness);
  }

  const openLightbox = (e, image) => {
    e.preventDefault();
    setLightboxImage(image);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    <div className="products-page animate-fade-in section">
      <div className="container">
        <SectionHeading 
          title="Product Catalogue" 
          subtitle="Explore our extensive range of high-quality section from system profiles."
        />

        <div className="filters-container glass-card">
          <div className="filter-group search-group">
            <Search className="filter-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search by product code..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="filter-input"
            />
          </div>

          <div className="filter-group">
            <Filter className="filter-icon" size={20} />
            <select 
              value={selectedSeries} 
              onChange={handleSeriesChange}
              className="filter-select"
            >
              <option value="">All Series</option>
              {categories.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <ArrowUpDown className="filter-icon" size={20} />
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="default">Sort By: Default</option>
              <option value="weight-asc">Weight: Low to High</option>
              <option value="weight-desc">Weight: High to Low</option>
              <option value="thick-asc">Thickness: Low to High</option>
            </select>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onImageClick={(e) => openLightbox(e, product.image)} 
              />
            ))}
          </div>
        ) : (
          <div className="no-results glass-card">
            <h3>No products found</h3>
            <p>Try adjusting your search or filters.</p>
            <button 
              className="btn btn-outline" 
              style={{ marginTop: '1rem' }}
              onClick={() => {
                setSearchTerm('');
                setSelectedSeries('');
                setSearchParams({});
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="lightbox-modal animate-fade-in" onClick={closeLightbox}>
          <div className="lightbox-content glass-card" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>
              <X size={24} />
            </button>
            <img src={lightboxImage} alt="Profile Diagram" className="lightbox-image" onError={(e) => e.target.style.display='none'} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
