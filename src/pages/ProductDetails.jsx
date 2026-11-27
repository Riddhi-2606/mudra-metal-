import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, MessageCircle, Scale, CheckCircle2 } from 'lucide-react';
import { getProductById } from '../data/products';
import { useAppContext } from '../context/AppContext';
import ProductDrawing from '../components/ProductDrawing';
import Button from '../components/Button';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { addToInquiry, addToCompare, compareItems } = useAppContext();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="section container" style={{ textAlign: 'center', padding: '10rem 0' }}>
        <h2>Product not found</h2>
        <Button to="/products" className="mt-4">Back to Products</Button>
      </div>
    );
  }

  const isCompared = compareItems.some(item => item.id === product.id);

  const handleCompare = () => {
    addToCompare(product);
  };

  const handleInquiry = () => {
    addToInquiry(product);
    alert(`${product.code} added to inquiry!`);
  };

  const handleWhatsApp = () => {
    const text = `Hello Mudra Metals, I would like to know the price for product code: ${product.code} (${product.series}). Weight: ${product.weight}kg.`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank');
  };

  const useCases = ['Windows', 'Doors', 'Railings', 'Fabrication', 'Sliding systems'];

  return (
    <div className="product-details-page section animate-fade-in">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-link">
          <ArrowLeft size={16} /> Back to Products
        </button>

        <div className="details-grid">
          <div className="details-visual">
            <ProductDrawing product={product} isLarge={true} />
          </div>

          <div className="details-info glass-card">
            <div className="badge">{product.series}</div>
            <h1 className="details-title">{product.code}</h1>
            
            <div className="table-container mt-4">
              <table className="styled-table spec-table">
                <tbody>
                  <tr>
                    <td>Product Code</td>
                    <td className="font-heading">{product.code}</td>
                  </tr>
                  <tr>
                    <td>Series</td>
                    <td>{product.series}</td>
                  </tr>
                  <tr>
                    <td>Width</td>
                    <td>{product.width} mm</td>
                  </tr>
                  {product.height && (
                    <tr>
                      <td>Height</td>
                      <td>{product.height} mm</td>
                    </tr>
                  )}
                  <tr>
                    <td>Thickness</td>
                    <td>{product.thickness} mm</td>
                  </tr>
                  <tr>
                    <td>Weight</td>
                    <td className="font-heading highlight">{product.weight.toFixed(3)} kg/12ft</td>
                  </tr>
                  {product.length && (
                    <tr>
                      <td>Standard Length</td>
                      <td>{product.length}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="use-cases mt-4">
              <h4 className="mb-2">Common Use Cases:</h4>
              <div className="tags">
                {useCases.map((useCase, idx) => (
                  <span key={idx} className="tag"><CheckCircle2 size={14} /> {useCase}</span>
                ))}
              </div>
            </div>

            <div className="details-actions mt-4">
              <Button onClick={handleInquiry} icon={<ShoppingCart size={20} />}>
                Add to Inquiry
              </Button>
              <Button variant="accent" onClick={handleWhatsApp} icon={<MessageCircle size={20} />}>
                Ask Price
              </Button>
              <Button 
                variant="outline" 
                onClick={handleCompare} 
                icon={<Scale size={20} />}
                className={isCompared ? 'active-outline' : ''}
              >
                {isCompared ? 'Compared' : 'Compare'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
