import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Phone } from 'lucide-react';
import { getClassByNumber } from '../data/trademarkClasses';
import NotFoundPage from './NotFoundPage';

export default function TrademarkClassDetailPage() {
  const { classNumber } = useParams();
  const cls = getClassByNumber(classNumber);

  if (!cls) {
    return <NotFoundPage />;
  }

  return (
    <div>
      <section className="page-mast">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 14, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <Link to="/">Home</Link> {' / '}
            <Link to="/trademark-classes">Trademark Classes</Link> {' / '}
            <span style={{ color: 'var(--navy-900)', fontWeight: 500 }}>Class {cls.number}</span>
          </nav>

          <div className="page-mast-grid">
            <div>
              <div className="page-mast-kicker">
                Nice Classification • {cls.type}
              </div>
              <h1 className="page-mast-title">
                Trademark Class {cls.number}: {cls.title}
              </h1>
            </div>
            <p className="page-mast-lead">{cls.summary}</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '48px 0 76px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 28, marginBottom: 36 }}>
            <div style={{ padding: 26, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
              <h2 style={{ fontSize: '1.2rem', margin: '0 0 14px', color: 'var(--navy-900)' }}>
                Commonly Covered {cls.type} in Class {cls.number}
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                {cls.examples.map((ex) => (
                  <li key={ex} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--brass-600)', flexShrink: 0, marginTop: 3 }} />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ padding: 26, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
              <h2 style={{ fontSize: '1.2rem', margin: '0 0 14px', color: 'var(--navy-900)' }}>
                Key Exclusions (Other Classes)
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 22px', display: 'grid', gap: 10 }}>
                {cls.exclusions.map((exc) => (
                  <li key={exc} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: 'var(--text-secondary)' }}>
                    <AlertCircle size={16} style={{ color: 'var(--navy-800)', flexShrink: 0, marginTop: 3 }} />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>

              <div style={{ paddingTop: 16, borderTop: '1px solid var(--border-hairline)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: 10, color: 'var(--navy-900)' }}>
                  Related Nice Classes:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {cls.related.map((relNum) => (
                    <Link
                      key={relNum}
                      to={`/trademark-class/${relNum}`}
                      style={{
                        padding: '6px 12px',
                        border: '1px solid var(--border-strong)',
                        borderRadius: 'var(--radius)',
                        fontSize: '0.85rem',
                        color: 'var(--navy-900)',
                      }}
                    >
                      Class {relNum}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: 28, background: 'var(--brass-tint)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
            <div style={{ maxWidth: 620 }}>
              <h2 style={{ fontSize: '1.25rem', margin: '0 0 8px', color: 'var(--navy-900)' }}>
                Ready to File Under Trademark Class {cls.number}?
              </h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Before filing Form TM-A, confirm whether your brand is clear in Class {cls.number} and related classes. Classification should be verified against your exact goods or services.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/trademark-search" className="btn btn-primary">
                Check Availability <ArrowRight size={15} />
              </Link>
              <a href="tel:+918339888868" className="btn btn-secondary">
                <Phone size={15} /> +91 83398 88868
              </a>
            </div>
          </div>

          <div style={{ marginTop: 32 }}>
            <Link to="/trademark-classes" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--navy-900)', fontWeight: 500 }}>
              <ArrowLeft size={16} /> Back to All 45 Trademark Classes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

