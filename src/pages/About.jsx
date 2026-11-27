import React from 'react';
import { ShieldCheck, PenTool, Box, Settings } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import './About.css';

const About = () => {
  return (
    <div className="about-page animate-fade-in">
      {/* Hero Section */}
      <section className="about-hero section">
        <div className="container text-center">
          <SectionHeading title="About Mudra Metals" subtitle="Leading supplier of premium aluminium profiles and window systems in Udaipur." />
          <div className="about-content glass-card">
            <p className="lead-text">
              Mudra Metals is an section from system supplier located in Hiran Mangri, Udaipur. We provide section from system profiles for window systems, domal sections, openable systems, gulf series, railing sections, and fabrication requirements.
            </p>
            <p>
              Our mission is to support builders, fabricators, architects, and contractors with high-quality materials that ensure durability, structural integrity, and aesthetic appeal. With a comprehensive technical catalogue and ready stock for bulk supply, we are your trusted partner for all aluminium architectural needs.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="features-section section section-dark">
        <div className="container">
          <SectionHeading title="Why Choose Us" />
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><ShieldCheck size={32} /></div>
              <h3>Quality Aluminium Profiles</h3>
              <p>We supply strictly tested, high-grade section from system that resist corrosion and structural fatigue over decades of use.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon"><PenTool size={32} /></div>
              <h3>Fabricator-Friendly</h3>
              <p>Our profiles are designed for easy cutting, punching, and assembly, saving time and labor costs for fabricators.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon"><Box size={32} /></div>
              <h3>Bulk Supply Support</h3>
              <p>We maintain significant inventory levels to ensure uninterrupted supply for large commercial and residential projects.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon"><Settings size={32} /></div>
              <h3>Technical Catalogue</h3>
              <p>Access detailed technical specifications, weights, and profile drawings to ensure exact calculations for your structural needs.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
