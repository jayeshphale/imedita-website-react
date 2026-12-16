import React from 'react';
import { Phone, Mail, Globe } from 'lucide-react';
import { trackLandingEvent } from '../../utils/seoHelpers';
import { 
  FacebookIcon, 
  TwitterIcon, 
  YoutubeIcon, 
  LinkedinIcon, 
  InstagramIcon, 
  WhatsappIcon 
} from './SocialIcons';

export const TopNavbar = () => {
  return (
    <div className="top-navbar-strip" role="region" aria-label="Contact and social channels">
      <div className="container top-navbar-container">
        {/* Left Side: Contact & Location Info */}
        <div className="top-nav-contact-list">
          <a
            href="tel:+918750004411"
            className="top-nav-contact-link top-nav-phone-link"
            onClick={() => trackLandingEvent('phone_click', { location: 'top_navbar' })}
          >
            <Phone size={13} className="top-nav-icon" aria-hidden="true" />
            <span>+91 8750004411</span>
          </a>

          <span className="top-nav-divider" aria-hidden="true"></span>

          <a href="mailto:info@imedita.com" className="top-nav-contact-link top-nav-email-link">
            <Mail size={13} className="top-nav-icon" aria-hidden="true" />
            <span>info@imedita.com</span>
          </a>

          <span className="top-nav-divider" aria-hidden="true"></span>

          <div className="top-nav-contact-link top-nav-location-link">
            <Globe size={13} className="top-nav-icon" aria-hidden="true" />
            <span>Baner, Pune, India</span>
          </div>
        </div>

        {/* Mobile Quick WhatsApp Button (Visible only on mobile < 640px) */}
        <a 
          href="https://wa.me/918750004411" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="top-nav-mobile-wa-btn"
          aria-label="Chat with I-Medita on WhatsApp"
          onClick={() => trackLandingEvent('whatsapp_click', { location: 'top_navbar_mobile' })}
        >
          <WhatsappIcon size={14} />
          <span>WhatsApp Us</span>
        </a>

        {/* Right Side: Official I-Medita Social Media Channels */}
        <div className="top-nav-social-list">
          <a 
            href="https://www.facebook.com/imeditaindia/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="top-social-btn" 
            title="Follow I-Medita on Facebook"
            aria-label="I-Medita Facebook"
          >
            <FacebookIcon size={14} />
          </a>

          <a 
            href="https://twitter.com/i_medita" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="top-social-btn" 
            title="Follow I-Medita on X (Twitter)"
            aria-label="I-Medita X (Twitter)"
          >
            <TwitterIcon size={14} />
          </a>

          <a 
            href="https://www.youtube.com/user/imeditaindia" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="top-social-btn" 
            title="Subscribe to I-Medita on YouTube"
            aria-label="I-Medita YouTube"
          >
            <YoutubeIcon size={14} />
          </a>

          <a 
            href="https://www.linkedin.com/company/i-medita/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="top-social-btn" 
            title="Connect with I-Medita on LinkedIn"
            aria-label="I-Medita LinkedIn"
          >
            <LinkedinIcon size={14} />
          </a>

          <a 
            href="https://www.instagram.com/imedita_learning" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="top-social-btn" 
            title="Follow I-Medita on Instagram"
            aria-label="I-Medita Instagram"
          >
            <InstagramIcon size={14} />
          </a>

          <a 
            href="https://wa.me/918750004411" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="top-social-btn top-social-whatsapp" 
            title="Chat with I-Medita on WhatsApp"
            aria-label="I-Medita WhatsApp"
            onClick={() => trackLandingEvent('whatsapp_click', { location: 'top_navbar_desktop' })}
          >
            <WhatsappIcon size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};
