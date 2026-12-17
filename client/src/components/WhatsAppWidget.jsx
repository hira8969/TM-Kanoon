import React, { useState } from 'react';
import { Send, X } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.24.59.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.65-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
    </svg>
  );
}

const WHATSAPP_NUMBER = '918339888868';

const SERVICE_OPTIONS = [
  'Trademark Registration',
  'Trademark Search',
  'Objection & Hearing',
  'Trademark Renewal',
  'Assignment / Brand Protection',
];

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [brand, setBrand] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);

  function openWhatsAppUrl(text) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function handleSubmit(e) {
    e.preventDefault();
    const lines = [
      'Hello TM Kanoon,',
      `Service: ${service}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      brand.trim() ? `Brand Name: ${brand.trim()}` : null,
      'Please share the process and fee details.',
    ].filter(Boolean);

    trackEvent('whatsapp_lead_submit', { service });
    openWhatsAppUrl(lines.join('\n'));
    setOpen(false);
  }

  function handleDirectChat() {
    trackEvent('whatsapp_direct_click', { location: 'sticky_widget' });
    openWhatsAppUrl('Hello TM Kanoon, I would like assistance with trademark registration.');
  }

  return (
    <div
      style={{
        position: 'fixed',
        right: 20,
        bottom: 20,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 12,
      }}
    >
      {open && (
        <div
          role="dialog"
          aria-label="Quick Trademark Enquiry on WhatsApp"
          style={{
            width: 'min(330px, calc(100vw - 32px))',
            background: '#ffffff',
            border: '1px solid var(--border-strong)',
            borderRadius: 6,
            boxShadow: '0 16px 40px rgba(8, 27, 51, 0.18)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: 'var(--navy-900)',
              color: '#ffffff',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>TM Kanoon Chambers</div>
              <div style={{ fontSize: '0.76rem', color: '#cfd8e4' }}>
                Quick Trademark Enquiry • +91 83398 88868
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp enquiry"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                padding: 4,
              }}
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{ padding: 16, display: 'grid', gap: 10 }}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name *"
              required
              aria-label="Your Name"
              style={{
                width: '100%',
                padding: '9px 11px',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius)',
                fontSize: '0.88rem',
              }}
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone / WhatsApp Number *"
              required
              aria-label="Phone Number"
              style={{
                width: '100%',
                padding: '9px 11px',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius)',
                fontSize: '0.88rem',
              }}
            />
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Brand / Logo Name (Optional)"
              aria-label="Brand Name"
              style={{
                width: '100%',
                padding: '9px 11px',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius)',
                fontSize: '0.88rem',
              }}
            />
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              aria-label="Select Service"
              style={{
                width: '100%',
                padding: '9px 11px',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius)',
                fontSize: '0.88rem',
                background: '#ffffff',
              }}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>

            <button
              type="submit"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                width: '100%',
                padding: '10px 14px',
                background: '#16a34a',
                color: '#ffffff',
                border: 'none',
                borderRadius: 'var(--radius)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              <Send size={15} /> Send on WhatsApp
            </button>

            <button
              type="button"
              onClick={handleDirectChat}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--navy-900)',
                fontSize: '0.8rem',
                textDecoration: 'underline',
                cursor: 'pointer',
                padding: '2px 0',
              }}
            >
              Or chat directly on WhatsApp →
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="WhatsApp Enquiry"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 9,
          padding: '12px 18px',
          background: '#16a34a',
          color: '#ffffff',
          border: 'none',
          borderRadius: 999,
          boxShadow: '0 8px 24px rgba(22, 163, 74, 0.35)',
          fontWeight: 600,
          fontSize: '0.92rem',
          cursor: 'pointer',
        }}
      >
        <WhatsAppIcon size={20} />
        <span>WhatsApp Us</span>
      </button>
    </div>
  );
}

