import React, { useEffect } from 'react';
import { ArrowRight, MessageCircle, Settings, Layers, Box, PenTool } from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import CategoryCard from '../components/CategoryCard';
import './Home.css';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    '27MM Domal Series',
    '29MM Window Section Series',
    '35MM Window Section Series',
    '40MM Openable Series',
    '50MM Openable Series',
    '29MM Gulf Series',
    'Railing Series'
  ];

  const stats = [
    { icon: <Layers size={32} />, title: "Multiple Series", desc: "Comprehensive range of systems" },
    { icon: <Settings size={32} />, title: "Technical Profiles", desc: "Precision engineered designs" },
    { icon: <Box size={32} />, title: "Bulk Supply", desc: "Ready stock for large projects" },
    { icon: <PenTool size={32} />, title: "Fabricator Friendly", desc: "Easy to assemble & install" }
  ];

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">MUDRA<span className="text-secondary">METALS</span></h1>
            <p className="hero-subtitle">Premium Aluminium Sections for System Windows in Udaipur</p>
            <div className="hero-actions">
              <Button to="/products" icon={<ArrowRight size={20} />}>Explore Catalogue</Button>
              <Button 
                variant="accent" 
                icon={<MessageCircle size={20} />} 
                onClick={() => window.open('https://wa.me/918290609959', '_blank')}
              >
                Get Quote on WhatsApp
              </Button>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="sliding-gallery glass-card">
              <div className="gallery-track">
                <img src="/images/profiles/27-0003.png" alt="27MM Domal Series" className="gallery-img" onError={(e) => e.target.style.display='none'} />
                <img src="/images/profiles/29sw-0098.png" alt="29MM Window Section Series" className="gallery-img" onError={(e) => e.target.style.display='none'} />
                <img src="/images/profiles/35-0120.png" alt="35MM Window Section Series" className="gallery-img" onError={(e) => e.target.style.display='none'} />
                <img src="/images/profiles/50-z-shutter.png" alt="50MM Openable Series" className="gallery-img" onError={(e) => e.target.style.display='none'} />
                {/* Duplicate for infinite loop effect */}
                <img src="/images/profiles/27-0003.png" alt="27MM Domal Series" className="gallery-img" onError={(e) => e.target.style.display='none'} />
                <img src="/images/profiles/29sw-0098.png" alt="29MM Window Section Series" className="gallery-img" onError={(e) => e.target.style.display='none'} />
              </div>
            </div>
            
            <div className="visual-overlay-card top-card glass-card">
              <div className="visual-icon"><Layers size={20} /></div>
              <span>Premium Sections</span>
            </div>
            <div className="visual-overlay-card bottom-card glass-card">
              <div className="visual-icon"><Settings size={20} /></div>
              <span>Heavy Duty</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section section-dark">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <h3 className="stat-title">{stat.title}</h3>
                <p className="stat-desc">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section section">
        <div className="container">
          <SectionHeading 
            title="Featured Categories" 
            subtitle="Explore our comprehensive range of aluminium profiles and sections for diverse architectural needs."
          />
          <div className="categories-grid">
            {categories.map((cat, index) => (
              <CategoryCard key={index} title={cat} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
