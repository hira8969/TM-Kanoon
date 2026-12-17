import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Calendar, ExternalLink, Search, ArrowRight } from 'lucide-react';
import { TRADEMARK_CLASSES } from '../data/trademarkClasses';
import { trackEvent } from '../utils/analytics';

export default function ToolsPage() {
  // 1. Statutory Fee Calculator state
  const [applicantType, setApplicantType] = useState('individual_msme');
  const [classCount, setClassCount] = useState(1);

  const govtFeePerClass = applicantType === 'individual_msme' ? 4500 : 9000;
  const totalGovtFee = govtFeePerClass * Math.max(1, Number(classCount) || 1);

  // 2. Quick Class Finder state
  const [classQuery, setClassQuery] = useState('');
  const matchedClasses = useMemo(() => {
    const q = classQuery.trim().toLowerCase();
    if (!q) return TRADEMARK_CLASSES.slice(0, 6);
    return TRADEMARK_CLASSES.filter(
      (c) =>
        String(c.number) === q ||
        c.title.toLowerCase().includes(q) ||
        c.examples.some((ex) => ex.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [classQuery]);

  // 3. Renewal Date Calculator state
  const [filingDate, setFilingDate] = useState('');
  const renewalInfo = useMemo(() => {
    if (!filingDate) return null;
    const d = new Date(filingDate);
    if (Number.isNaN(d.getTime())) return null;
    const expiry = new Date(d);
    expiry.setFullYear(expiry.getFullYear() + 10);
    const windowOpens = new Date(expiry);
    windowOpens.setFullYear(windowOpens.getFullYear() - 1);
    const graceEnds = new Date(expiry);
    graceEnds.setMonth(graceEnds.getMonth() + 6);
    const fmt = (dt) => dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    return {
      windowOpens: fmt(windowOpens),
      expiry: fmt(expiry),
      graceEnds: fmt(graceEnds),
    };
  }, [filingDate]);

  return (
    <div>
      <section className="page-mast">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 14, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <Link to="/">Home</Link> {' / '}
            <span style={{ color: 'var(--navy-900)', fontWeight: 500 }}>Free Trademark Tools</span>
          </nav>
          <div className="page-mast-grid">
            <div>
              <div className="page-mast-kicker">Interactive Utilities</div>
              <h1 className="page-mast-title">Trademark Fee, Class &amp; Renewal Tools</h1>
            </div>
            <p className="page-mast-lead">
              Estimate official IP India statutory e-filing fees, look up Nice Classification
              classes, and calculate 10-year renewal windows.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: '48px 0 76px' }}>
        <div className="container" style={{ display: 'grid', gap: 32 }}>
          {/* Tool 1: Fee Calculator */}
          <div style={{ padding: 28, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, color: 'var(--navy-900)' }}>
              <Calculator size={20} />
              <h2 style={{ fontSize: '1.25rem', margin: 0 }}>IP India Statutory Fee Estimator (Form TM-A)</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, alignItems: 'end' }}>
              <div>
                <label htmlFor="applicant-type" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: 6 }}>
                  Applicant Category
                </label>
                <select
                  id="applicant-type"
                  value={applicantType}
                  onChange={(e) => {
                    setApplicantType(e.target.value);
                    trackEvent('tool_fee_calculator', { category: e.target.value });
                  }}
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)', background: '#fff' }}
                >
                  <option value="individual_msme">Individual / Startup (DPIIT) / MSME (Udyam)</option>
                  <option value="company">Company / LLP / Partnership (Non-MSME)</option>
                </select>
              </div>
              <div>
                <label htmlFor="class-count" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: 6 }}>
                  Number of Classes
                </label>
                <input
                  id="class-count"
                  type="number"
                  min={1}
                  max={45}
                  value={classCount}
                  onChange={(e) => setClassCount(Math.max(1, Math.min(45, Number(e.target.value) || 1)))}
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)' }}
                />
              </div>
              <div style={{ padding: '12px 16px', background: 'var(--brass-tint)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Estimated Official E-Filing Fee</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--navy-900)' }}>
                  ₹{totalGovtFee.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
            <p style={{ margin: '14px 0 0', fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              Based on Trade Marks Rules, 2017 statutory e-filing slabs (₹4,500 per class for Individuals/Startups/MSMEs; ₹9,000 per class for Others). Professional charges are separate.
            </p>
          </div>

          {/* Tool 2: Class Finder */}
          <div style={{ padding: 28, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--navy-900)' }}>
                <Search size={20} />
                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Quick Trademark Class Finder</h2>
              </div>
              <Link to="/trademark-classes" style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--navy-900)' }}>
                Browse all 45 classes →
              </Link>
            </div>
            <input
              type="search"
              value={classQuery}
              onChange={(e) => setClassQuery(e.target.value)}
              placeholder="Type your product or service (e.g., cosmetics, restaurant, software, clothing)..."
              aria-label="Quick trademark class finder"
              style={{ width: '100%', padding: '11px 14px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)', marginBottom: 18 }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 14 }}>
              {matchedClasses.map((cls) => (
                <Link
                  key={cls.number}
                  to={`/trademark-class/${cls.number}`}
                  style={{ display: 'block', padding: 14, border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}
                >
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--brass-600)' }}>
                    CLASS {cls.number} ({cls.type.toUpperCase()})
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--navy-900)', margin: '4px 0' }}>{cls.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{cls.examples[0]}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Tool 3: Renewal Calculator + Official Portals */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 24 }}>
            <div style={{ padding: 28, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, color: 'var(--navy-900)' }}>
                <Calendar size={20} />
                <h2 style={{ fontSize: '1.2rem', margin: 0 }}>10-Year Renewal Date Calculator</h2>
              </div>
              <label htmlFor="filing-date" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: 6 }}>
                Application / Last Renewal Date
              </label>
              <input
                id="filing-date"
                type="date"
                value={filingDate}
                onChange={(e) => setFilingDate(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)', marginBottom: 14 }}
              />
              {renewalInfo ? (
                <div style={{ fontSize: '0.9rem', display: 'grid', gap: 6, color: 'var(--text-secondary)' }}>
                  <div><strong>Renewal Window Opens:</strong> {renewalInfo.windowOpens}</div>
                  <div><strong>10-Year Expiry Date:</strong> {renewalInfo.expiry}</div>
                  <div><strong>6-Month Grace Ends:</strong> {renewalInfo.graceEnds}</div>
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Select your application or last renewal date to estimate statutory Form TM-R timelines.
                </p>
              )}
            </div>

            <div style={{ padding: 28, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
              <h2 style={{ fontSize: '1.2rem', margin: '0 0 10px', color: 'var(--navy-900)' }}>
                Official IP India Search &amp; Status
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 18px' }}>
                For live public records or application status, use the official Government of India
                Trade Marks Registry portals—or request an attorney-led clearance opinion.
              </p>
              <div style={{ display: 'grid', gap: 10 }}>
                <a
                  href="https://tmrsearch.ipindia.gov.in/tmrpublicsearch/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ justifyContent: 'space-between' }}
                >
                  <span>IP India Public Search Portal</span> <ExternalLink size={15} />
                </a>
                <Link to="/trademark-search" className="btn btn-primary" style={{ justifyContent: 'space-between' }}>
                  <span>Request Attorney Clearance Report</span> <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

