import React from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout from '../components/LegalPageLayout';

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Regulatory Notice"
      title="Disclaimer"
      subtitle="Legal notices regarding informational content, regulatory compliance, and trademark registration outcomes."
      lastUpdated="17 March 2024"
    >
      <div className="legal-section">
        <h2>1. Informational Purpose Only</h2>
        <p>
          The information provided on the TM Kanoon website regarding trademark registration,
          objections, hearings, renewals, assignments, licensing, and brand enforcement is
          intended solely for general informational purposes and does not constitute formal
          legal advice or solicitation.
        </p>
      </div>

      <div className="legal-section">
        <h2>2. No Automatic Attorney-Client Relationship</h2>
        <p>
          Viewing this website, reading service descriptions, or contacting TM Kanoon by phone
          or email does not establish an attorney-client relationship until a formal
          engagement and authorization (such as Form TM-48) is executed in accordance with our{' '}
          <Link
            to="/terms-and-conditions"
            style={{ fontWeight: 600, color: 'var(--navy-900)', textDecoration: 'underline' }}
          >
            Terms &amp; Conditions
          </Link>
          .
        </p>
      </div>

      <div className="legal-section">
        <h2>3. No Guarantee of Registry Approval</h2>
        <p>
          Final acceptance, publication, or registration of any trademark is strictly governed by
          the Trade Marks Act, 1999 and adjudicated by the Trade Marks Registry. Past filing
          statistics reflect historical matters handled by{' '}
          <strong>TM Kanoon</strong> and do not
          guarantee identical outcomes for future applications.
        </p>
      </div>

      <div className="legal-section">
        <h2>4. Accuracy &amp; External References</h2>
        <p>
          While TM Kanoon endeavors to keep statutory timelines and procedural descriptions
          accurate, government rules, forms, and official fees are subject to periodic revision
          by the authorities without prior notice.
        </p>
      </div>

      <div className="legal-section">
        <h2>5. Contact for Clarification</h2>
        <p>
          For official clarification regarding our services or office details, contact{' '}
          <strong>
            Mallick Complex, Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar, Odisha
            &ndash; 751001
          </strong>{' '}
          at{' '}
          <a href="tel:+918339888868" style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
            +91 83398 88868
          </a>{' '}
          during Monday &ndash; Saturday: 10:00 AM &ndash; 6:00 PM.
        </p>
      </div>
    </LegalPageLayout>
  );
}

