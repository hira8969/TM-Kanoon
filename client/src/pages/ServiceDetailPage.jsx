import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, FileText, Phone, Scale } from 'lucide-react';
import { DEFAULT_SERVICES } from '../data/catalog';
import { FAQS } from '../data/faqs';
import { trackEvent } from '../utils/analytics';

const ALIAS_TO_SLUG = {
  'trademark-registration': 'trademark-registration',
  'logo-registration': 'trademark-registration',
  'brand-registration': 'trademark-registration',
  'trademark-registration-fees': 'trademark-registration',
  'trademark-search': 'trademark-search',
  'trademark-status': 'trademark-search',
  'trademark-objection': 'objection-hearing',
  'objection-hearing': 'objection-hearing',
  'trademark-renewal': 'trademark-renewal',
  'trademark-assignment': 'assignment-licensing',
  'assignment-licensing': 'assignment-licensing',
  'trademark-opposition': 'brand-protection',
  'trademark-infringement': 'brand-protection',
  'brand-protection': 'brand-protection',
};

const ROUTE_OVERRIDES = {
  'trademark-registration-fees': {
    kicker: 'Statutory & Professional Fee Guide',
    title: 'Trademark Registration Fees in India',
    lead: 'Transparent statutory IP India e-filing fee structure (₹4,500 for Individuals, Startups & MSMEs; ₹9,000 for Companies) and end-to-end filing assistance.',
  },
  'trademark-opposition': {
    kicker: 'Contested Proceedings',
    title: 'Trademark Opposition & Counter-Statement',
    lead: 'Filing Notice of Opposition (Form TM-O) within the 4-month Trademark Journal window or defending your published mark with Counter-Statements and evidence.',
  },
  'trademark-status': {
    kicker: 'Application Monitoring',
    title: 'Trademark Application Status & Registry Tracking',
    lead: 'Structured monitoring of Form TM-A applications through Formalities Check, Examination, Journal Publication, and Registration Certificate issuance.',
  },
  'logo-registration': {
    kicker: 'Device Mark Protection',
    title: 'Logo & Device Mark Registration in India',
    lead: 'Protect your brand logo, emblem, and visual identity under Vienna Classification and Nice Classes before the Indian Trade Marks Registry.',
  },
  'brand-registration': {
    kicker: 'Wordmark & Brand Identity',
    title: 'Brand Name Registration in India',
    lead: 'Secure statutory rights in your business name, wordmark, or tagline across Goods (Classes 1–34) and Services (Classes 35–45).',
  },
};

export default function ServiceDetailPage({ routeSlug }) {
  const params = useParams();
  const rawSlug = routeSlug || params.slug || 'trademark-registration';
  const mappedSlug = ALIAS_TO_SLUG[rawSlug] || rawSlug;
  const service =
    DEFAULT_SERVICES.find((s) => s.slug === mappedSlug) || DEFAULT_SERVICES[0];
  const override = ROUTE_OVERRIDES[rawSlug] || null;
  const relatedServices = DEFAULT_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const relevantFaqs = FAQS.slice(0, 4);

  return (
    <div>
      <section className="page-mast">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 14, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <Link to="/">Home</Link> {' / '}
            <Link to="/services">Services</Link> {' / '}
            <span style={{ color: 'var(--navy-900)', fontWeight: 500 }}>
              {override ? override.title : service.title}
            </span>
          </nav>

          <div className="page-mast-grid">
            <div>
              <div className="page-mast-kicker">
                {override ? override.kicker : 'TM Kanoon Practice Area'}
              </div>
              <h1 className="page-mast-title">
                {override ? override.title : service.title}
              </h1>
            </div>
            <p className="page-mast-lead">
              {override ? override.lead : service.detailedOverview}
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: '52px 0 72px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 36 }}>
            <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', padding: 28, borderRadius: 'var(--radius)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, color: 'var(--navy-900)' }}>
                <Scale size={18} />
                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Scope &amp; Deliverables</h2>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 18, lineHeight: 1.7 }}>
                {service.detailedOverview}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
                {service.deliverables.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: 'var(--text-primary)' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--brass-600)', flexShrink: 0, marginTop: 3 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {service.timeline && (
                <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-hairline)', display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <Clock size={16} style={{ color: 'var(--brass-600)' }} />
                  <span>{service.timeline}</span>
                </div>
              )}
            </div>

            <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', padding: 28, borderRadius: 'var(--radius)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, color: 'var(--navy-900)' }}>
                <FileText size={18} />
                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Documents &amp; Information Required</h2>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'grid', gap: 12 }}>
                {service.documentsRequired.map((doc) => (
                  <li key={doc} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: 'var(--text-primary)' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--navy-800)', flexShrink: 0, marginTop: 3 }} />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div style={{ padding: 20, background: 'var(--brass-tint)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
                <h3 style={{ fontSize: '1.05rem', margin: '0 0 8px', color: 'var(--navy-900)' }}>
                  Speak With Our Chambers
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '0 0 16px' }}>
                  Get clear guidance on Nice classes, statutory fees, and filing timelines before submitting your application.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <Link
                    to="/contact"
                    className="btn btn-primary"
                    onClick={() => trackEvent('consultation_cta_click', { service: rawSlug })}
                  >
                    Request Consultation <ArrowRight size={15} />
                  </Link>
                  <a
                    href="tel:+918339888868"
                    className="btn btn-secondary"
                    onClick={() => trackEvent('phone_click', { location: rawSlug })}
                  >
                    <Phone size={15} /> +91 83398 88868
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Helpful Tools & Related Links */}
          <div style={{ marginTop: 48, paddingTop: 36, borderTop: '1px solid var(--border-hairline)' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 18 }}>Related Trademark Services &amp; Resources</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/${rel.slug === 'objection-hearing' ? 'trademark-objection' : rel.slug === 'assignment-licensing' ? 'trademark-assignment' : rel.slug}`}
                  style={{ display: 'block', padding: 20, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}
                >
                  <div style={{ fontWeight: 600, color: 'var(--navy-900)', marginBottom: 6 }}>{rel.title}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{rel.shortDescription}</div>
                </Link>
              ))}
              <Link
                to="/trademark-classes"
                style={{ display: 'block', padding: 20, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}
              >
                <div style={{ fontWeight: 600, color: 'var(--navy-900)', marginBottom: 6 }}>45 Trademark Classes Directory</div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Find the right Nice Classification class for your goods or services.</div>
              </Link>
            </div>
          </div>

          {/* Quick FAQs */}
          <div style={{ marginTop: 48, paddingTop: 36, borderTop: '1px solid var(--border-hairline)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
              <h2 style={{ fontSize: '1.35rem', margin: 0 }}>Frequently Asked Questions</h2>
              <Link to="/faq" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--navy-900)' }}>
                View all FAQs →
              </Link>
            </div>
            <div style={{ display: 'grid', gap: 14 }}>
              {relevantFaqs.map((faq) => (
                <div key={faq.question} style={{ padding: 18, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
                  <h3 style={{ fontSize: '1rem', margin: '0 0 6px', color: 'var(--navy-900)' }}>{faq.question}</h3>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 36 }}>
            <Link to="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--navy-900)', fontWeight: 500 }}>
              <ArrowLeft size={16} /> Back to All Practice Areas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

