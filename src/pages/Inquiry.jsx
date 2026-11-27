import React, { useState } from 'react';
import { ShoppingCart, Trash2, MessageCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import SectionHeading from '../components/SectionHeading';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import './Inquiry.css';

const Inquiry = () => {
  const { inquiryItems, removeFromInquiry, updateInquiryQuantity, clearInquiry } = useAppContext();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: 'Home',
    message: ''
  });

  if (inquiryItems.length === 0) {
    return (
      <div className="inquiry-page section">
        <div className="container">
          <SectionHeading title="Your Inquiry Cart" />
          <EmptyState 
            icon={<ShoppingCart size={40} />}
            title="Your inquiry cart is empty"
            message="Looks like you haven't added any products to your inquiry yet."
            actionText="Browse Catalogue"
            actionLink="/products"
          />
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone) {
      alert("Please enter your name and phone number.");
      return;
    }

    let messageText = `*New Inquiry from ${formData.name}*\n`;
    messageText += `Phone: ${formData.phone}\n`;
    messageText += `Project Type: ${formData.projectType}\n`;
    
    if (formData.message) {
      messageText += `Message: ${formData.message}\n`;
    }
    
    messageText += `\n*Requested Products:*\n`;
    
    inquiryItems.forEach((item, index) => {
      messageText += `${index + 1}. ${item.code} (${item.series})\n`;
      messageText += `   Quantity: ${item.quantity} | Weight: ${item.weight}kg\n`;
    });

    const whatsappNumber = '918290609959';
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="inquiry-page section animate-fade-in">
      <div className="container">
        <SectionHeading title="Inquiry Request" subtitle="Review your selected profiles and send us a message on WhatsApp for the best quotation." align="left" />

        <div className="inquiry-grid">
          <div className="inquiry-items-container glass-card">
            <div className="inquiry-header">
              <h3>Selected Profiles ({inquiryItems.length})</h3>
              <button className="clear-btn" onClick={clearInquiry}>Clear All</button>
            </div>
            
            <div className="inquiry-list">
              {inquiryItems.map(item => (
                <div key={item.id} className="inquiry-item">
                  <div className="item-info">
                    <span className="item-series">{item.series}</span>
                    <h4 className="item-code">{item.code}</h4>
                    <span className="item-weight">Weight: {item.weight.toFixed(3)} kg</span>
                  </div>
                  
                  <div className="item-actions">
                    <div className="qty-controls">
                      <button 
                        onClick={() => updateInquiryQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >-</button>
                      <input 
                        type="number" 
                        value={item.quantity} 
                        onChange={(e) => updateInquiryQuantity(item.id, parseInt(e.target.value) || 1)}
                        min="1"
                      />
                      <button onClick={() => updateInquiryQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    
                    <button 
                      className="item-remove" 
                      onClick={() => removeFromInquiry(item.id)}
                      title="Remove Item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="inquiry-form-container glass-card">
            <h3>Customer Details</h3>
            <form onSubmit={handleSendWhatsApp} className="inquiry-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleInputChange} 
                  className="form-control"
                  placeholder="Enter WhatsApp number"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Project Type</label>
                <select 
                  name="projectType" 
                  value={formData.projectType} 
                  onChange={handleInputChange} 
                  className="form-control"
                >
                  <option value="Home">Home / Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Builder">Builder</option>
                  <option value="Fabricator">Fabricator</option>
                  <option value="Contractor">Contractor</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Message (Optional)</label>
                <textarea 
                  name="message" 
                  value={formData.message} 
                  onChange={handleInputChange} 
                  className="form-control"
                  placeholder="Any specific requirements..."
                  rows="3"
                ></textarea>
              </div>

              <Button 
                type="submit" 
                variant="accent" 
                className="w-100 mt-4" 
                icon={<MessageCircle size={20} />}
              >
                Send via WhatsApp
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inquiry;
