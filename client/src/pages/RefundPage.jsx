import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';

export default function RefundPage() {
  return (
    <LegalPageLayout
      eyebrow="Billing & Cancellation"
      title="Refund Policy"
      subtitle="Guidelines governing service cancellations, government fee disbursements, and refund requests."
      lastUpdated="17 March 2024"
    >
      <div className="legal-section">
        <h2>1. General Refund Framework</h2>
        <p>
          TM Kanoon strives for clear communication on every trademark registration, search,
          renewal, opposition, or brand protection engagement. Because legal drafting and
          Registry preparation may begin after confirmation, professional service fees can be
          refunded only when a cancellation request is received before work starts.
        </p>
      </div>

      <div className="legal-section">
        <h2>2. Non-Refundable Government &amp; Statutory Fees</h2>
        <p>
          Official fees paid to the Trade Marks Registry (IP India), stamp duty, or third-party
          statutory charges are non-refundable once submitted or processed on your behalf.
        </p>
      </div>

      <div className="legal-section">
        <h2>3. Professional Fee Eligibility</h2>
        <ul>
          <li>
            <strong>Before Work Commences:</strong>{' '}
            You may request a refund of professional service fees by contacting us before any
            work on your matter begins.
          </li>
          <li>
            <strong>After Work Begins:</strong> Once document review, trademark search,
            drafting, or filing preparation starts, professional service fees are
            non-refundable.
          </li>
          <li>
            <strong>Registry Outcomes:</strong> Trademark acceptance, objections, or refusals
            depend on statutory Registry review. A Registry outcome does not qualify for a
            refund once work has started.
          </li>
        </ul>
      </div>

      <div className="legal-section">
        <h2>4. Processing Timelines</h2>
        <p>
          Approved refunds will be credited back to the original payment method within{' '}
          <strong>[Placeholder: X–Y Business Days]</strong> after written confirmation from our
          billing team.
        </p>
      </div>

      <div className="legal-section">
        <h2>5. How to Request a Refund Review</h2>
        <p>
          Please email your engagement reference and payment details to{' '}
          <a href="mailto:support@tmkanoon.com" style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
            support@tmkanoon.com
          </a>{' '}
          or reach our office at{' '}
          <a href="tel:+918339888868" style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
            +91 83398 88868
          </a>{' '}
          (Monday &ndash; Saturday: 10:00 AM &ndash; 6:00 PM).
        </p>
      </div>
    </LegalPageLayout>
  );
}

