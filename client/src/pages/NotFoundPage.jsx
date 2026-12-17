import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Search } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="page-mast" style={{ padding: '72px 0 96px' }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="page-mast-kicker">404 — Page Not Found</div>
        <h1 className="page-mast-title" style={{ marginBottom: 16 }}>
          The page you requested could not be found
        </h1>
        <p className="page-mast-lead" style={{ marginBottom: 28 }}>
          The link may have moved or been mistyped. You can return to our homepage, explore
          trademark services, or browse the 45 Nice Classification classes.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Link to="/" className="btn btn-primary">
            <Home size={16} /> Go to Homepage
          </Link>
          <Link to="/services" className="btn btn-secondary">
            <ArrowLeft size={16} /> View Trademark Services
          </Link>
          <Link to="/trademark-classes" className="btn btn-secondary">
            <Search size={16} /> Browse 45 Classes
          </Link>
        </div>
      </div>
    </section>
  );
}

