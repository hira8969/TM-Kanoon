import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogs';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))],
    []
  );

  const visiblePosts = useMemo(() => {
    if (selectedCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <section className="page-mast">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 14, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <Link to="/">Home</Link> {' / '}
            <span style={{ color: 'var(--navy-900)', fontWeight: 500 }}>Trademark Guides &amp; Blog</span>
          </nav>
          <div className="page-mast-grid">
            <div>
              <div className="page-mast-kicker">IP Knowledge Base</div>
              <h1 className="page-mast-title">Trademark &amp; Brand Protection Guides</h1>
            </div>
            <p className="page-mast-lead">
              Practical, legally informed guides on trademark registration in India, statutory
              fees, examination objections, Nice classes, and brand protection.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: '44px 0 76px' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 'var(--radius)',
                  border: '1px solid var(--border-strong)',
                  background: selectedCategory === cat ? 'var(--navy-900)' : 'var(--bg-surface)',
                  color: selectedCategory === cat ? '#fff' : 'var(--text-primary)',
                  cursor: 'pointer',
                  fontSize: '0.86rem',
                  fontWeight: 500,
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 24 }}>
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: 24,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: 'var(--radius)',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--brass-600)', marginBottom: 10 }}>
                    {post.category}
                  </div>
                  <h2 style={{ fontSize: '1.18rem', margin: '0 0 10px', lineHeight: 1.35 }}>
                    <Link to={`/blog/${post.slug}`} style={{ color: 'var(--navy-900)' }}>
                      {post.title}
                    </Link>
                  </h2>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 16px' }}>
                    {post.excerpt}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', gap: 14, fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Calendar size={13} /> {post.updatedAt}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={13} /> {post.readTime}
                    </span>
                  </div>
                  <Link
                    to={`/blog/${post.slug}`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.88rem', fontWeight: 600, color: 'var(--navy-900)' }}
                  >
                    Read Guide <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

