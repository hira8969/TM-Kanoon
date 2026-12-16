import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div>
      {/* Editorial Ivory Masthead */}
      <section className="page-mast">
        <div className="container">
          <div className="page-mast-grid">
            <div>
              <div className="page-mast-kicker">Bhubaneswar Chambers</div>
              <h1 className="page-mast-title">Contact Our Office</h1>
            </div>
            <p className="page-mast-lead">
              Have a question regarding trademark filing, objections, or renewals? Reach our
              chambers directly by telephone, email, or visit during working hours.
            </p>
          </div>
        </div>
      </section>

      {/* Centered Chambers Directory */}
      <section style={{ padding: '52px 0 76px' }}>
        <div className="container">
          <div className="contact-directory contact-directory--centered">
            <div className="contact-dir-row">
              <MapPin size={20} strokeWidth={1.6} className="contact-dir-icon" />
              <div>
                <h2>Office Address</h2>
                <p className="contact-dir-value">
                  Mallick Complex, Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar,
                  Odisha &ndash; 751001
                </p>
                <span className="contact-dir-note">
                  TM Kanoon &mdash; Trademark Registration &amp; Protection
                </span>
              </div>
            </div>

            <div className="contact-dir-row">
              <Phone size={20} strokeWidth={1.6} className="contact-dir-icon" />
              <div>
                <h2>Telephone</h2>
                <p className="contact-dir-value">
                  <a href="tel:+918339888868" className="contact-dir-link">
                    +91 83398 88868
                  </a>
                </p>
                <span className="contact-dir-note">
                  Direct office line during operating hours
                </span>
              </div>
            </div>

            <div className="contact-dir-row">
              <Mail size={20} strokeWidth={1.6} className="contact-dir-icon" />
              <div>
                <h2>Email</h2>
                <p className="contact-dir-value">
                  <a href="mailto:support@tmkanoon.com" className="contact-dir-link">
                    support@tmkanoon.com
                  </a>
                </p>
                <span className="contact-dir-note">
                  For trademark filings, documents, and status enquiries
                </span>
              </div>
            </div>

            <div className="contact-dir-row">
              <Clock size={20} strokeWidth={1.6} className="contact-dir-icon" />
              <div>
                <h2>Operating Hours</h2>
                <p className="contact-dir-value">
                  Monday &ndash; Saturday: 10:00 AM &ndash; 6:00 PM
                </p>
                <span className="contact-dir-note">Closed on Sundays &amp; Public Holidays</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
