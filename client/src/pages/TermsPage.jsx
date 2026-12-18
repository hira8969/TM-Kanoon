import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal Documentation"
      title="Terms & Conditions"
      subtitle="Governing your access to and use of TM Kanoon website and trademark support services."
      lastUpdated="17 March 2024"
    >
      <div className="legal-section">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using the website operated by{' '}
          <strong>TM Kanoon</strong>, which operates under{' '}
          <strong>TSMTX Solution Private Limited</strong> (&ldquo;TM
          Kanoon&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), you agree to be bound by these
          Terms &amp; Conditions and all applicable laws of India. If you do not agree with
          any part of these terms, please refrain from using this website.
        </p>
      </div>

      <div className="legal-section">
        <h2>2. Scope of Trademark &amp; IP Services</h2>
        <p>
          TM Kanoon provides assistance with trademark registration, trademark availability
          searches, objection and hearing support, renewals, assignments, licensing, and brand
          protection services in India.
        </p>
        <ul>
          <li>
            All statutory filings, timelines, and approvals remain subject to examination and
            discretion of the Office of the Controller General of Patents, Designs and Trade
            Marks (Trade Marks Registry).
          </li>
          <li>
            Submitting information or browsing this website does not automatically create an
            attorney-client relationship unless confirmed via a formal engagement agreement.
          </li>
        </ul>
      </div>

      <div className="legal-section">
        <h2>3. Client Responsibilities</h2>
        <p>
          You agree to provide accurate, complete, and authentic documents, brand names, logo
          files, and applicant details required for filing or prosecuting trademark matters. TM
          Kanoon is not liable for delays or adverse orders arising from inaccurate or delayed
          submissions by the applicant.
        </p>
      </div>

      <div className="legal-section">
        <h2>4. Fees &amp; Government Charges</h2>
        <p>
          Professional service charges and official Trade Marks Registry government fees are
          communicated separately prior to engagement under{' '}
          <strong>[Placeholder: Approved Fee Schedule / Engagement Terms]</strong>. Statutory
          government fees are non-refundable once remitted to the Registry.
        </p>
      </div>

      <div className="legal-section">
        <h2>5. Intellectual Property</h2>
        <p>
          All website content, including the TM Kanoon brand mark, layout, text, graphics, and
          software code, is owned by or licensed to TM Kanoon and may not be reproduced or
          redistributed without prior written authorization.
        </p>
      </div>

      <div className="legal-section">
        <h2>6. Limitation of Liability &amp; Governing Law</h2>
        <p>
          To the fullest extent permitted by law, TM Kanoon&rsquo;s total liability for any claim
          relating to services rendered shall be limited to{' '}
          <strong>[Placeholder: Approved Liability Cap Terms]</strong>. These Terms are
          governed by the laws of India, with exclusive jurisdiction vested in the courts at{' '}
          <strong>[Placeholder: Bhubaneswar, Odisha — Confirm Jurisdiction]</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}

