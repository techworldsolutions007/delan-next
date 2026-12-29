'use client';
import { useState, useEffect } from 'react';
import EOSSBanner from './EOSSBanner';
import Marquee from './Marquee';

// EOSS ends at midnight IST on Jan 1, 2027 (i.e. Dec 31 at 11:59 PM IST)
const SALE_END = new Date('2027-01-01T00:00:00+05:30').getTime();

export default function SaleAwareStrip() {
  // Initialise from real clock — same value on server & client so no hydration mismatch
  const [active, setActive] = useState(() => Date.now() < SALE_END);

  useEffect(() => {
    if (!active) return;
    const remaining = SALE_END - Date.now();
    if (remaining <= 0) { setActive(false); return; }
    // Flip to Marquee at the exact moment the sale ends
    const id = setTimeout(() => setActive(false), remaining);
    return () => clearTimeout(id);
  }, [active]);

  return active ? <EOSSBanner /> : <Marquee />;
}
