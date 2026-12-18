import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Data Protection"
      title="Privacy Policy"
      subtitle="How TM Kanoon collects, safeguards, and handles your personal and business information."
      lastUpdated="17 March 2024"
    >
      <div className="legal-section">
        <h2>1. Information We Collect</h2>
        <p>
          When you communicate with TM Kanoon by telephone, email, or in person regarding
          trademark registration or brand protection services, we may collect:
        </p>
        <ul>
          <li>
            Contact details such as your name, email address, phone number, and business
            address.
          </li>
          <li>
            Trademark filing particulars including brand names, logos, goods/services
            descriptions, and statutory KYC documents required for Registry filings.
          </li>
          <li>
            Basic technical log data (such as browser type and IP address) generated during
            standard website hosting.
          </li>
        </ul>
      </div>

      <div className="legal-section">
        <h2>2. Purpose of Processing</h2>
        <p>
          Your information is used strictly to evaluate your trademark requirements, prepare and
          file applications with the Trade Marks Registry, communicate case updates, and comply
          with legal and regulatory obligations.
        </p>
      </div>

      <div className="legal-section">
        <h2>3. Confidentiality &amp; Disclosure</h2>
        <p>
          We do not sell or rent your personal data to third parties. Information may be shared
          only with authorized legal counsel, statutory government portals (such as IP India),
          or where required by law or court order. Note that approved trademark filings become
          part of public Registry records as mandated by statute.
        </p>
      </div>

      <div className="legal-section">
        <h2>4. Data Security &amp; Retention</h2>
        <p>
          TM Kanoon implements reasonable administrative and technical safeguards to protect
          client records. Records are retained for{' '}
          <strong>the duration of the active engagement and statutory compliance period</strong>{' '}
          or as required under applicable Indian law.
        </p>
      </div>

      <div className="legal-section">
        <h2>5. Grievance Officer &amp; Contact</h2>
        <p>
          For privacy requests, corrections, or data inquiries, please contact{' '}
          <strong>the Grievance Officer, TSMTS Solutions Private Limited</strong> at{' '}
          <a href="mailto:support@tmkanoon.com" style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
            support@tmkanoon.com
          </a>{' '}
          or call{' '}
          <a href="tel:+918339888868" style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
            +91 83398 88868
          </a>{' '}
          during Monday &ndash; Saturday: 10:00 AM &ndash; 6:00 PM.
        </p>
      </div>
    </LegalPageLayout>
  );
}

