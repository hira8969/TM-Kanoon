import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Search,
  Scale,
  RefreshCw,
  FileText,
  ShieldCheck,
  X,
  CheckCircle2,
  Clock,
  Phone,
} from 'lucide-react';
import { api } from '../services/api';
import { DEFAULT_SERVICES } from '../data/catalog';

const ICON_MAP = {
  registration: Award,
  search: Search,
  objection: Scale,
  renewal: RefreshCw,
  assignment: FileText,
  protection: ShieldCheck,
};

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export default function ServicesPage() {
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
    let mounted = true;
    api
      .getServices()
      .then((res) => {
        if (mounted && Array.isArray(res.services) && res.services.length > 0) {
          setServices(res.services);
        }
      })
      .catch(() => {
        // Keep seeded default services if backend is offline
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div>
      {/* Editorial Ivory Masthead */}
      <section className="page-mast" style={{ padding: '44px 0 40px' }}>
        <div className="container" style={{ maxWidth: 760, textAlign: 'center' }}>
          <div className="page-mast-kicker" style={{ marginBottom: 8 }}>
            Practice Areas
          </div>
          <h1 className="page-mast-title" style={{ marginBottom: 14 }}>
            Comprehensive Trademark Services
          </h1>
          <p className="page-mast-lead" style={{ margin: '0 auto', maxWidth: 620 }}>
            We provide structured end-to-end trademark services—from initial clearance and
            Form TM-A filing to hearings, renewals, assignments, and brand enforcement.
          </p>
        </div>
      </section>

      {/* Architectural 3x2 Hairline Practice Matrix */}
      <section style={{ padding: '48px 0 72px' }}>
        <div className="container">
          <div className="services-matrix">
            {services.map((service, index) => {
              const Icon = ICON_MAP[service.iconKey] || ShieldCheck;
              const roman = ROMAN_NUMERALS[index] || String(index + 1);
              return (
                <article key={service.slug} className="service-cell">
                  <div>
                    <div className="service-cell-top">
                      <span className="service-cell-num">Practice {roman}</span>
                      <Icon size={22} strokeWidth={1.5} className="service-cell-icon" />
                    </div>
                    <h2>{service.title}</h2>
                    <p>{service.shortDescription}</p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
                    <Link
                      to={`/${service.slug === 'objection-hearing' ? 'trademark-objection' : service.slug === 'assignment-licensing' ? 'trademark-assignment' : service.slug}`}
                      className="link-chamber"
                    >
                      Explore Service
                    </Link>
                    <button
                      type="button"
                      className="link-chamber"
                      onClick={() => setActiveService(service)}
                      style={{ opacity: 0.8 }}
                    >
                      Quick Overview
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div className="modal-panel">
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveService(null)}
              aria-label="Close service details"
            >
              <X size={18} />
            </button>

            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                color: 'var(--brass-600)',
              }}
            >
              TM Kanoon Practice Scope
            </span>
            <h2
              id="service-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                margin: '6px 0 10px',
                fontSize: '1.6rem',
                color: 'var(--navy-900)',
              }}
            >
              {activeService.title}
            </h2>
            <p style={{ margin: '0 0 16px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              {activeService.detailedOverview}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--bg-canvas)',
                borderLeft: '2px solid var(--brass-500)',
                padding: '10px 14px',
                marginBottom: 18,
                fontSize: '0.84rem',
                fontWeight: 600,
                color: 'var(--navy-900)',
              }}
            >
              <Clock size={16} color="var(--brass-600)" />
              <span>{activeService.timeline}</span>
            </div>

            {activeService.deliverables?.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <h3
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    margin: '0 0 8px',
                    color: 'var(--navy-900)',
                  }}
                >
                  Scope &amp; Deliverables
                </h3>
                <ul
                  style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 8,
                        fontSize: '0.86rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        color="var(--brass-600)"
                        style={{ flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeService.documentsRequired?.length > 0 && (
              <div style={{ marginBottom: 22 }}>
                <h3
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    margin: '0 0 8px',
                    color: 'var(--navy-900)',
                  }}
                >
                  Required Documentation
                </h3>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 5,
                  }}
                >
                  {activeService.documentsRequired.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a
                href="tel:+918339888868"
                className="btn-editorial btn-editorial--navy"
                style={{ flex: 1 }}
              >
                <Phone size={15} /> Call +91 83398 88868
              </a>
              <Link
                to="/contact"
                className="btn-editorial btn-editorial--ghost"
                onClick={() => setActiveService(null)}
              >
                Chambers Address
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
