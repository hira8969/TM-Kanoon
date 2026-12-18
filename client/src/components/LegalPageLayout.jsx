import React from 'react';
import { Phone, Clock } from 'lucide-react';

export default function LegalPageLayout({ eyebrow, title, subtitle, lastUpdated, children }) {
  return (
    <div>
      <section className="page-mast">
        <div className="container">
          <div className="page-mast-grid">
            <div>
              <div className="page-mast-kicker">{eyebrow}</div>
              <h1 className="page-mast-title">{title}</h1>
            </div>
            <p className="page-mast-lead">{subtitle}</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '44px 0 72px' }}>
        <div className="container">
          <article className="legal-document-wrap">
            <div className="legal-doc-meta">
              <span>
                <strong>Entity:</strong> TM Kanoon (TSMTX Solutions Private Limited)
              </span>
              <span>
                <strong>Effective Date:</strong> {lastUpdated}
              </span>
            </div>

            {children}

            <div
              style={{
                marginTop: 32,
                paddingTop: 22,
                borderTop: '1px solid var(--border-hairline)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: 22,
                fontSize: '0.86rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Phone size={15} color="var(--brass-600)" />
                <a
                  href="tel:+918339888868"
                  style={{ fontWeight: 600, color: 'var(--navy-900)' }}
                >
                  +91 83398 88868
                </a>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Clock size={15} color="var(--brass-600)" />
                Monday &ndash; Saturday: 10:00 AM &ndash; 6:00 PM
              </span>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
