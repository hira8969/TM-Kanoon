import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const EXPERTISE_AREAS = [
  'Trademark Registration',
  'Clearance Search',
  'Objections & Hearings',
  '10-Year Renewals',
  'Assignments & Licensing',
  'Brand Enforcement',
];

const PRACTICE_PRINCIPLES = [
  {
    number: '01',
    title: 'Start with clarity',
    description:
      'Understand the mark, relevant classes, and potential conflicts before you move ahead with a filing.',
  },
  {
    number: '02',
    title: 'Navigate each stage',
    description:
      'Get support with applications, Registry correspondence, objections, and hearings as your matter progresses.',
  },
  {
    number: '03',
    title: 'Protect over time',
    description:
      'Plan for renewals, ownership changes, licensing, and practical brand protection after registration.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <p className="about-hero-kicker">About TM Kanoon</p>
            <h1 className="about-hero-title">
              Protecting the names you build your business on.
            </h1>
            <p className="about-hero-lead">
              Trademark guidance for businesses, startups, and independent creators—from
              the first search to long-term brand protection.
            </p>
            <Link to="/services" className="btn-editorial btn-editorial--brass">
              Explore our services <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-principles-section">
        <div className="container">
          <div className="about-section-heading">
            <p className="page-mast-kicker">A considered approach</p>
            <h2>Steady support through every trademark stage</h2>
            <p>
              Every brand has its own needs. We help make the process clearer, from
              understanding your options to managing the next step.
            </p>
          </div>

          <div className="about-principles-grid">
            {PRACTICE_PRINCIPLES.map((principle) => (
              <article className="about-principle" key={principle.number}>
                <span className="about-principle-number">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-practice-section">
        <div className="container about-practice-grid">
          <div className="about-expertise-panel">
            <p className="page-mast-kicker">Our practice</p>
            <h2>Focused on trademark and brand protection</h2>
            <p>
              TM Kanoon assists with trademark registration, clearance searches,
              objection responses, hearings, renewals, assignments, licensing, and
              enforcement matters before the Trade Marks Registry.
            </p>
            <div className="about-practice-tags" aria-label="Trademark practice areas">
              {EXPERTISE_AREAS.map((area) => (
                <span key={area} className="practice-tag">
                  {area}
                </span>
              ))}
            </div>
            <Link to="/services" className="link-chamber">
              View all services <ArrowRight size={14} />
            </Link>
          </div>

          <aside className="about-office-card">
            <p className="about-office-kicker">Our office</p>
            <h2>Bhubaneswar, Odisha</h2>
            <p>
              Mallick Complex, Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar,
              Odisha – 751001
            </p>
            <Link to="/contact" className="about-office-link">
              Get in touch <ArrowRight size={15} />
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
