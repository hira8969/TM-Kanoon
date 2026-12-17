import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { TRADEMARK_CLASSES } from '../data/trademarkClasses';

export default function TrademarkClassesPage() {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRADEMARK_CLASSES.filter((cls) => {
      if (filterType !== 'All' && cls.type !== filterType) return false;
      if (!q) return true;
      return (
        String(cls.number) === q ||
        `class ${cls.number}`.includes(q) ||
        cls.title.toLowerCase().includes(q) ||
        cls.summary.toLowerCase().includes(q) ||
        cls.examples.some((ex) => ex.toLowerCase().includes(q))
      );
    });
  }, [query, filterType]);

  return (
    <div>
      <section className="page-mast">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 14, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <Link to="/">Home</Link> {' / '}
            <span style={{ color: 'var(--navy-900)', fontWeight: 500 }}>Trademark Classes (1–45)</span>
          </nav>
          <div className="page-mast-grid">
            <div>
              <div className="page-mast-kicker">Nice Classification Directory</div>
              <h1 className="page-mast-title">45 Trademark Classes in India</h1>
            </div>
            <p className="page-mast-lead">
              India follows the 45-class Nice Classification system: Classes 1–34 cover physical
              goods and Classes 35–45 cover services. Search below to find the right class for
              your brand.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: '44px 0 76px' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
            <div style={{ position: 'relative', flex: '1 1 320px', maxWidth: 480 }}>
              <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by product, service, or class (e.g. clothing, software, 25)..."
                aria-label="Search trademark classes"
                style={{
                  width: '100%',
                  padding: '11px 14px 11px 40px',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.95rem',
                  background: 'var(--bg-surface)',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              {['All', 'Goods', 'Services'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterType(tab)}
                  style={{
                    padding: '9px 16px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border-strong)',
                    background: filterType === tab ? 'var(--navy-900)' : 'var(--bg-surface)',
                    color: filterType === tab ? '#fff' : 'var(--text-primary)',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                  }}
                >
                  {tab === 'All' ? 'All 45 Classes' : tab === 'Goods' ? 'Goods (1–34)' : 'Services (35–45)'}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 20 }}>
            {filtered.map((cls) => (
              <Link
                key={cls.number}
                to={`/trademark-class/${cls.number}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: 22,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: 'var(--radius)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--brass-600)' }}>
                      Class {cls.number}
                    </span>
                    <span style={{ fontSize: '0.75rem', padding: '2px 8px', background: 'var(--bg-stone)', color: 'var(--text-secondary)', borderRadius: 'var(--radius)' }}>
                      {cls.type}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '1.1rem', margin: '0 0 8px', color: 'var(--navy-900)' }}>
                    {cls.title}
                  </h2>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '0 0 14px', lineHeight: 1.55 }}>
                    {cls.examples.slice(0, 3).join(' • ')}
                  </p>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy-900)' }}>
                  View Class {cls.number} Details <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ padding: 36, textAlign: 'center', background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)' }}>
              No matching classes found for &ldquo;{query}&rdquo;. Try another keyword or{' '}
              <Link to="/contact" style={{ textDecoration: 'underline', color: 'var(--navy-900)' }}>
                ask our IP team
              </Link>
              .
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

