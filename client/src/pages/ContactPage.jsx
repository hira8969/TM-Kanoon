import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div>
      {/* Arranged Editorial Masthead */}
      <section className="page-mast" style={{ padding: '44px 0 40px' }}>
        <div className="container" style={{ maxWidth: 760, textAlign: 'center' }}>
          <div className="page-mast-kicker" style={{ marginBottom: 8 }}>
            Bhubaneswar Chambers
          </div>
          <h1 className="page-mast-title" style={{ marginBottom: 14 }}>
            Contact Our Office
          </h1>
          <p className="page-mast-lead" style={{ margin: '0 auto', maxWidth: 600 }}>
            Have a question regarding trademark filing, objections, or renewals? Reach our
            chambers directly by telephone, email, or visit during working hours.
          </p>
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
