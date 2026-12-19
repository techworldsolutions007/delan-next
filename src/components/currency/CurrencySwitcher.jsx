'use client';
import { useEffect, useState } from 'react';
import { useCurrency } from './CurrencyProvider';
import { CURRENCIES } from '@/lib/currency';

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null; // prevents hydration mismatch

  return (
    <label style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <span style={{
        position: 'absolute', width: 1, height: 1, overflow: 'hidden',
        clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap',
      }}>
        Currency
      </span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        style={{
          appearance: 'none',
          WebkitAppearance: 'none',
          background: 'transparent',
          border: '1px solid currentColor',
          borderRadius: 2,
          color: 'inherit',
          cursor: 'pointer',
          fontSize: '0.65rem',
          fontWeight: 600,
          letterSpacing: '0.1em',
          padding: '3px 20px 3px 7px',
          textTransform: 'uppercase',
        }}
      >
        {Object.values(CURRENCIES).map((c) => (
          <option key={c.code} value={c.code}>{c.label}</option>
        ))}
      </select>
      <svg
        width="8" height="8" viewBox="0 0 8 8" fill="none"
        style={{ position: 'absolute', right: 6, pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <path d="M1 2.5L4 5.5L7 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </label>
  );
}
