import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PRACTICE_INDEX = [
  { num: '01', label: 'Trademark Registration', to: '/services' },
  { num: '02', label: 'Trademark Search', to: '/services' },
  { num: '03', label: 'Objection & Hearing', to: '/services' },
  { num: '04', label: 'Renewal & Maintenance', to: '/services' },
  { num: '05', label: 'Brand Protection', to: '/services' },
];

const CHAMBERS_PILLARS = [
  {
    num: '01',
    title: 'Dedicated Trademark Counsel',
    description:
      'Applications, classification opinions, and Registry appearances handled by practitioners experienced in Indian intellectual property law.',
  },
  {
    num: '02',
    title: 'Transparent Statutory Process',
    description:
      'Every filing stage—from initial clearance search to Trade Marks Journal publication—is communicated with clear documentation and tracking.',
  },
  {
    num: '03',
    title: 'End-to-End Representation',
    description:
      'Continuity across Form TM-A filing, Section 9/11 replies, show-cause hearings, 10-year renewals, and post-registration assignments.',
  },
  {
    num: '04',
    title: 'Built for Indian Enterprises',
    description:
      'Structured representation for founders, MSMEs, startups, and established commercial houses across India.',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Architectural Split Chambers Hero */}
      <section className="home-chambers-hero">
        <div className="container">
          <div className="home-hero-grid">
            <div className="home-hero-copy">
              <div className="editorial-kicker">Trademark Registration &amp; Protection</div>
              <h1 className="home-hero-title">
                Protect Your Brand
                <br />
                with TM Kanoon
              </h1>
              <p className="home-hero-lead">
                End-to-end trademark registration, Registry prosecution, and brand
                protection services for individuals, startups, and businesses across India.
              </p>

              <div className="home-hero-actions">
                <Link to="/services" className="btn-editorial btn-editorial--brass">
                  Explore Practice Areas <ArrowRight size={15} />
                </Link>
                <Link to="/process" className="home-hero-link">
                  View Filing Procedure <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="home-hero-media">
              <img
                src="/images/hero-home.jpg"
                alt="Legal gavel and trademark law volume on chamber desk"
              />
            </div>
          </div>
        </div>

        {/* 5-Column Practice Index Bar */}
        <div className="practice-strip">
          <div className="container">
            <div className="practice-strip-grid">
              {PRACTICE_INDEX.map((item) => (
                <Link key={item.num} to={item.to} className="practice-strip-item">
                  <span className="practice-strip-num">{item.num}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Editorial Chambers Ledger */}
      <section className="chambers-section">
        <div className="container">
          <div className="chambers-split">
            <div>
              <h2 className="chambers-intro-title">
                Why Businesses Entrust Their Marks to TM Kanoon
              </h2>
              <div className="chambers-intro-rule" />
              <p className="chambers-intro-body">
                Securing a trademark requires careful class strategy, rigorous prior-mark
                clearance, and timely statutory replies before the Trade Marks Registry.
              </p>
            </div>

            <div className="ledger-list">
              {CHAMBERS_PILLARS.map((pillar) => (
                <div key={pillar.num} className="ledger-row">
                  <div className="ledger-num">{pillar.num}</div>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
