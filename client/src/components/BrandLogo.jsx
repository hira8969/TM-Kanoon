import React from 'react';

export default function BrandLogo({ variant = 'light', compact = false }) {
  const width = compact ? 300 : 360;
  const height = compact ? 47 : 56;

  if (variant === 'dark') {
    return (
      <svg
        className={`brand-logo${compact ? ' brand-logo--compact' : ''}`}
        width={width}
        height={height}
        viewBox="0 0 640 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="TM Kanoon — Trademark Registration & Protection"
      >
        <rect x="0" y="12" width="104" height="76" fill="#FFFFFF" />
        <polygon points="76,12 104,12 104,40" fill="#C5A669" />
        <text
          x="51"
          y="69"
          textAnchor="middle"
          fill="#081B33"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="48"
          letterSpacing="-2"
        >
          TM
        </text>
        <rect x="126" y="14" width="2" height="72" fill="rgba(255,255,255,0.65)" />
        <text
          x="150"
          y="57"
          fill="#FFFFFF"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="47"
          letterSpacing="2"
        >
          KANOON
        </text>
        <text
          x="151"
          y="80"
          fill="#CFD8E4"
          fontFamily="Arial, sans-serif"
          fontWeight="500"
          fontSize="11"
          letterSpacing="2.1"
        >
          TRADEMARK REGISTRATION &amp; PROTECTION
        </text>
      </svg>
    );
  }

  return (
    <img
      className={`brand-logo${compact ? ' brand-logo--compact' : ''}`}
      src="/logo-original.jpg"
      alt="TM Kanoon — Trademark Registration & Protection"
      style={{
        display: 'block',
        width,
        height,
        maxWidth: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
      }}
    />
  );
}
