import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import BrandLogo from './BrandLogo';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About Us' },
  { to: '/process', label: 'Process' },
  { to: '/contact', label: 'Contact' },
];

const RESOURCE_LINKS = [
  { to: '/trademark-registration', label: 'Trademark Registration' },
  { to: '/trademark-classes', label: '45 Trademark Classes' },
  { to: '/tools', label: 'Fee & Class Tools' },
  { to: '/blog', label: 'Guides & Blog' },
  { to: '/faq', label: 'FAQs' },
];

const LEGAL_LINKS = [
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/refund-policy', label: 'Refund Policy' },
  { to: '/disclaimer', label: 'Disclaimer' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand Summary */}
          <div className="footer-brand-col">
            <Link to="/" aria-label="TM Kanoon Home">
              <BrandLogo variant="dark" compact />
            </Link>
            <p className="footer-tagline">
              Trademark searches, registration, and ongoing brand protection for businesses
              and founders.
            </p>
          </div>

          <div className="footer-navigation-col">
            <div className="footer-navigation-groups">
              <div className="footer-col">
                <h4>Quick Links</h4>
                <nav className="footer-nav" aria-label="Footer Navigation">
                  {QUICK_LINKS.map((item) => (
                    <Link key={item.to} to={item.to}>
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="footer-col">
                <h4>Resources</h4>
                <nav className="footer-nav" aria-label="Trademark Resources">
                  {RESOURCE_LINKS.map((item) => (
                    <Link key={item.to} to={item.to}>
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="footer-col">
                <h4>Legal</h4>
                <nav className="footer-nav" aria-label="Legal Pages">
                  {LEGAL_LINKS.map((item) => (
                    <Link key={item.to} to={item.to}>
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          <div className="footer-col footer-contact-col">
            <h4>Office &amp; Hours</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={15} className="footer-contact-icon" />
                <span>
                  Mallick Complex, Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar,
                  Odisha &ndash; 751001
                </span>
              </li>
              <li>
                <Phone size={15} className="footer-contact-icon" />
                <a href="tel:+918339888868">+91 83398 88868</a>
              </li>
              <li>
                <Mail size={15} className="footer-contact-icon" />
                <a href="mailto:support@tmkanoon.com">support@tmkanoon.com</a>
              </li>
              <li>
                <Clock size={15} className="footer-contact-icon" />
                <span>Monday &ndash; Saturday: 10:00 AM &ndash; 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; 2024 TM Kanoon. All rights reserved. &bull; Operates under TSMTX Solutions
            Private Limited.
          </span>
          <span>Trademark Registration &amp; Brand Protection</span>
        </div>
      </div>
    </footer>
  );
}
