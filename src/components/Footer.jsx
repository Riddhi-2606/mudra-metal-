import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <h3 className="footer-logo">MUDRA<span>METALS</span></h3>
          <p className="footer-desc">
            Premium section from system & window systems supplier in Udaipur. We serve builders, fabricators, architects, and direct customers with top quality products.
          </p>
        </div>
        
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/products">Catalogue</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Contact Us</h4>
          <div className="contact-info">
            <div className="info-item">
              <MapPin size={18} />
              <span>Opp. Swagat Vatika, Sector-4, Hiran Mangri, Udaipur</span>
            </div>
            <div className="info-item">
              <Phone size={18} />
              <span>+91 9672229167
+91 8290609959  </span> {/* Placeholder phone */}
            </div>
            <div className="info-item">
              <MessageCircle size={18} />
              <span>+91 9672229167
+91 8290609959 </span> {/* Placeholder phone */}
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Mudra Metals. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
