import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock, ShieldCheck } from 'lucide-react';
import { BLOG_POSTS, getBlogBySlug } from '../data/blogs';
import NotFoundPage from './NotFoundPage';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div>
      <section className="page-mast">
        <div className="container" style={{ maxWidth: 880 }}>
          <nav aria-label="Breadcrumb" style={{ marginBottom: 14, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <Link to="/">Home</Link> {' / '}
            <Link to="/blog">Blog</Link> {' / '}
            <span style={{ color: 'var(--navy-900)', fontWeight: 500 }}>{post.category}</span>
          </nav>

          <div className="page-mast-kicker">{post.category}</div>
          <h1 className="page-mast-title" style={{ marginBottom: 16 }}>
            {post.title}
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <span>By {post.author}</span>
            <span>Reviewed by: {post.reviewer}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={14} /> Updated {post.updatedAt}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Clock size={14} /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      <section style={{ padding: '44px 0 76px' }}>
        <div className="container" style={{ maxWidth: 880 }}>
          {/* Table of Contents */}
          <div style={{ padding: 20, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)', marginBottom: 32 }}>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--navy-900)', marginBottom: 10 }}>
              In This Guide
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {post.sections.map((sec) => (
                <li key={sec.heading}>{sec.heading}</li>
              ))}
            </ul>
          </div>

          <article style={{ display: 'grid', gap: 28 }}>
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 style={{ fontSize: '1.35rem', color: 'var(--navy-900)', margin: '0 0 12px' }}>
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} style={{ color: 'var(--text-secondary)', lineHeight: 1.75, margin: '0 0 14px', fontSize: '1rem' }}>
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </article>

          {/* Informational Legal Note */}
          <div style={{ marginTop: 32, padding: 18, background: 'var(--bg-stone)', borderLeft: '3px solid var(--brass-500)', fontSize: '0.88rem', color: 'var(--text-secondary)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <ShieldCheck size={18} style={{ color: 'var(--navy-900)', flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Informational Note:</strong> This guide summarizes general provisions under
              the Trade Marks Act, 1999 and IP India rules. It is for informational purposes only
              and does not constitute formal legal advice or guarantee trademark registration.
            </span>
          </div>

          {/* CTA */}
          <div style={{ marginTop: 32, padding: 26, background: 'var(--brass-tint)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <div>
              <h2 style={{ fontSize: '1.2rem', margin: '0 0 6px', color: 'var(--navy-900)' }}>
                Need Assistance With Your Trademark?
              </h2>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                Explore our {post.relatedService.label} or speak with our Bhubaneswar chambers.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to={post.relatedService.to} className="btn btn-primary">
                {post.relatedService.label} <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Related Guides */}
          <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--border-hairline)' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: 16 }}>Related Trademark Guides</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  style={{ display: 'block', padding: 18, background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brass-600)', textTransform: 'uppercase', marginBottom: 6 }}>
                    {item.category}
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--navy-900)', fontSize: '0.96rem' }}>
                    {item.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 32 }}>
            <Link to="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--navy-900)', fontWeight: 500 }}>
              <ArrowLeft size={16} /> Back to All Guides
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

