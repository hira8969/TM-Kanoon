import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const WHATSAPP_NUMBER = '918339888868';

const SERVICES = [
  'Trademark Registration',
  'Trademark Search',
  'Objection & Hearing',
  'Trademark Renewal',
  'Assignment & Licensing',
  'Brand Protection & Opposition',
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [brand, setBrand] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [message, setMessage] = useState('');

  function handleEnquirySubmit(e) {
    e.preventDefault();
    const lines = [
      'Hello TM Kanoon Chambers,',
      `Service: ${service}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      brand.trim() ? `Brand / Mark: ${brand.trim()}` : null,
      message.trim() ? `Details: ${message.trim()}` : null,
    ].filter(Boolean);

    trackEvent('contact_enquiry_submit', { service });
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <div>
      {/* Balanced Editorial Header */}
      <section className="page-mast" style={{ padding: '44px 0 40px' }}>
        <div className="container" style={{ maxWidth: 780, textAlign: 'center' }}>
          <div className="page-mast-kicker" style={{ marginBottom: 8 }}>
            Bhubaneswar Chambers
          </div>
          <h1 className="page-mast-title" style={{ marginBottom: 14 }}>
            Contact Our Office
          </h1>
          <p className="page-mast-lead" style={{ margin: '0 auto', maxWidth: 620 }}>
            Have a question regarding trademark filing, examination objections, or renewals?
            Reach our chambers directly by telephone, email, WhatsApp, or visit during working
            hours.
          </p>
        </div>
      </section>

      {/* 2-Column Chambers Directory + Quick Enquiry */}
      <section style={{ padding: '48px 0 76px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 32,
              alignItems: 'start',
            }}
          >
            {/* Left: Chambers Details Card */}
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius)',
                padding: 32,
                display: 'grid',
                gap: 24,
              }}
            >
              <div>
                <h2 style={{ fontSize: '1.35rem', margin: '0 0 6px', color: 'var(--navy-900)' }}>
                  Chambers Directory
                </h2>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  TM Kanoon — Trademark Registration &amp; Protection
                </p>
              </div>

              <div style={{ display: 'grid', gap: 20 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <MapPin size={19} strokeWidth={1.6} style={{ color: 'var(--brass-600)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: 4 }}>
                      Office Address
                    </div>
                    <p style={{ margin: 0, color: 'var(--navy-900)', fontWeight: 500, lineHeight: 1.55 }}>
                      Mallick Complex, Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar,
                      Odisha &ndash; 751001
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <Phone size={19} strokeWidth={1.6} style={{ color: 'var(--brass-600)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: 4 }}>
                      Telephone
                    </div>
                    <a
                      href="tel:+918339888868"
                      onClick={() => trackEvent('phone_click', { location: 'contact_page' })}
                      style={{ color: 'var(--navy-900)', fontWeight: 600, fontSize: '1.02rem' }}
                    >
                      +91 83398 88868
                    </a>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      Direct office line during operating hours
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <Mail size={19} strokeWidth={1.6} style={{ color: 'var(--brass-600)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: 4 }}>
                      Email
                    </div>
                    <a
                      href="mailto:support@tmkanoon.com"
                      onClick={() => trackEvent('email_click', { location: 'contact_page' })}
                      style={{ color: 'var(--navy-900)', fontWeight: 600 }}
                    >
                      support@tmkanoon.com
                    </a>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      For trademark filings, documents, and status enquiries
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <Clock size={19} strokeWidth={1.6} style={{ color: 'var(--brass-600)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: 4 }}>
                      Operating Hours
                    </div>
                    <div style={{ color: 'var(--navy-900)', fontWeight: 500 }}>
                      Monday &ndash; Saturday: 10:00 AM &ndash; 6:00 PM
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      Closed on Sundays &amp; Public Holidays
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 8, borderTop: '1px solid var(--border-hairline)' }}>
                <a
                  href="tel:+918339888868"
                  className="btn btn-primary"
                  onClick={() => trackEvent('phone_click', { location: 'contact_cta' })}
                >
                  <Phone size={15} /> Call Now
                </a>
                <a
                  href="mailto:support@tmkanoon.com"
                  className="btn btn-secondary"
                  onClick={() => trackEvent('email_click', { location: 'contact_cta' })}
                >
                  <Mail size={15} /> Email Chambers
                </a>
              </div>
            </div>

            {/* Right: Consultation & Enquiry Form */}
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius)',
                padding: 32,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <MessageSquare size={18} style={{ color: 'var(--brass-600)' }} />
                <h2 style={{ fontSize: '1.35rem', margin: 0, color: 'var(--navy-900)' }}>
                  Request a Callback or Quote
                </h2>
              </div>
              <p style={{ margin: '0 0 22px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Share your brand details below to start an instant consultation on WhatsApp.
              </p>

              <form onSubmit={handleEnquirySubmit} style={{ display: 'grid', gap: 16 }}>
                <div>
                  <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy-900)' }}>
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)', fontSize: '0.94rem' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
                  <div>
                    <label htmlFor="contact-phone" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy-900)' }}>
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)', fontSize: '0.94rem' }}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-brand" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy-900)' }}>
                      Brand / Logo Name
                    </label>
                    <input
                      id="contact-brand"
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      placeholder="Optional"
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)', fontSize: '0.94rem' }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy-900)' }}>
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)', fontSize: '0.94rem', background: '#fff' }}
                  >
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy-900)' }}>
                    Brief Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Goods/services description, MSME status, or application number..."
                    style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)', fontSize: '0.94rem', resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                  Send Enquiry on WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
