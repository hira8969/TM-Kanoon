import React, { useState } from 'react';
import {
  Search,
  FileText,
  ClipboardCheck,
  Megaphone,
  Award,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const PROCESS_STEPS = [
  {
    stage: 'Stage I',
    title: 'Trademark Search',
    description: 'Check the availability and uniqueness of your brand name or logo.',
    details:
      'Our IP team screens the Indian Trade Marks Registry across phonetic equivalents, wordmarks, and Vienna device codes to minimize refusal risks under Sections 9 and 11.',
    icon: Search,
  },
  {
    stage: 'Stage II',
    title: 'Application Filing',
    description: 'File the trademark application with the Trademark Registry.',
    details:
      'We draft and file Form TM-A online along with your user claim and MSME/Startup concession documents. You receive your official filing receipt and can start using the ™ symbol immediately.',
    icon: FileText,
  },
  {
    stage: 'Stage III',
    title: 'Examination',
    description: 'The Registry examines your application for any objections.',
    details:
      'The Registrar reviews the application and issues an Examination Report. If any objection is raised, our attorneys file a reasoned legal reply backed by statutory grounds and case law.',
    icon: ClipboardCheck,
  },
  {
    stage: 'Stage IV',
    title: 'Publication',
    description: 'Your mark is published in the Trademark Journal for opposition (if any).',
    details:
      'Once accepted, the trademark is advertised in the official Trade Marks Journal for a mandatory 4-month window to invite any third-party oppositions.',
    icon: Megaphone,
  },
  {
    stage: 'Stage V',
    title: 'Registration',
    description:
      'On successful completion, your trademark is registered and a certificate is issued.',
    details:
      'With no uncontested oppositions, the Registry issues your official Trademark Registration Certificate valid for 10 years, allowing you to use the ® symbol.',
    icon: Award,
  },
];

export default function ProcessPage() {
  const [expandedStage, setExpandedStage] = useState('Stage I');

  return (
    <div>
      {/* Editorial Ivory Masthead */}
      <section className="page-mast">
        <div className="container">
          <div className="page-mast-grid">
            <div>
              <div className="page-mast-kicker">Filing Procedure</div>
              <h1 className="page-mast-title">
                Trademark Registration Process
              </h1>
            </div>
            <p className="page-mast-lead">
              A transparent, structured, and fully digital five-stage procedure before the
              Indian Trade Marks Registry from clearance through registration.
            </p>
          </div>
        </div>
      </section>

      {/* Statutory Procedure Ledger */}
      <section style={{ padding: '48px 0 72px' }}>
        <div className="container">
          <div className="procedure-ledger">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              const isOpen = expandedStage === step.stage;
              return (
                <div key={step.stage} className="procedure-row">
                  <button
                    type="button"
                    className="procedure-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedStage(isOpen ? null : step.stage)}
                  >
                    <span className="procedure-stage">{step.stage}</span>
                    <Icon size={20} strokeWidth={1.55} className="procedure-icon" />
                    <div>
                      <h2 className="procedure-title">{step.title}</h2>
                      <p className="procedure-desc">{step.description}</p>
                    </div>
                    <span style={{ color: 'var(--text-muted)', paddingTop: 4 }}>
                      {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="procedure-details">
                      <div className="procedure-details-box">{step.details}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
