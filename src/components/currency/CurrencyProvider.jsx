'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { CURRENCIES, CURRENCY_COOKIE, BASE_CURRENCY, isCurrency } from '@/lib/currency';

const CurrencyContext = createContext(null);

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  return ctx;
}

function readCookie() {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${CURRENCY_COOKIE}=([^;]+)`));
  if (!match) return null;
  const val = decodeURIComponent(match[1]);
  return isCurrency(val) ? val : null;
}

function writeCookie(code) {
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);
  document.cookie = `${CURRENCY_COOKIE}=${code}; path=/; expires=${expires.toUTCString()}; samesite=lax`;
}

export function CurrencyProvider({ rates, children }) {
  // Always start with INR so server HTML and first client render match (hydration safety).
  const [currency, setCurrencyState] = useState(BASE_CURRENCY);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const saved = readCookie();
    if (saved) {
      if (saved !== currency) setCurrencyState(saved);
      setMounted(true);
      return;
    }

    fetch('/api/country', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        const detected = data?.currency;
        if (detected && isCurrency(detected)) {
          setCurrencyState(detected);
          writeCookie(detected);
        }
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setMounted(true); });

    return () => { cancelled = true; };
  }, []);

  const setCurrency = (c) => {
    if (!(c in CURRENCIES)) return;
    setCurrencyState(c);
    writeCookie(c);
  };

  return (
    <CurrencyContext.Provider value={{ currency: mounted ? currency : BASE_CURRENCY, setCurrency, rates }}>
      {children}
    </CurrencyContext.Provider>
  );
}
