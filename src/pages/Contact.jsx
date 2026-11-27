import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import Button from '../components/Button';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-page">
      <section className="page-hero">
        <h1>Contact Mudra Metals</h1>
        <p>Premium Section from System & Window Sections in Udaipur</p>
      </section>

      <section className="contact-section">
        <div className="contact-card">
          <h2>Mudra Metals</h2>

          <div className="contact-item">
            <MapPin size={22} />
            <p>Opp. Swagat Vatika, Sector-4, Hiran Mangri, Udaipur</p>
          </div>

          <div className="contact-item">
            <Phone size={22} />
            <div>
              <p>
                <a href="tel:+919672229167">+91 9672229167</a>
              </p>
              <p>
                <a href="tel:+918290609959">+91 8290609959</a>
              </p>
            </div>
          </div>

          <div className="contact-item">
            <Mail size={22} />
            <p>
              <a href="mailto:rawalsurendrasingh@gmail.com">
                rawalsurendrasingh@gmail.com
              </a>
            </p>
          </div>

          <Button
            variant="accent"
            icon={<MessageCircle size={20} />}
            onClick={() => window.open('https://wa.me/918290609959', '_blank')}
          >
            WhatsApp: +91 8290609959
          </Button>
        </div>

        <div className="map-placeholder">
          <h3>Visit Our Store</h3>
          <p>Opp. Swagat Vatika, Sector-4, Hiran Mangri, Udaipur</p>
        </div>
      </section>
    </div>
  );
}

export default Contact;