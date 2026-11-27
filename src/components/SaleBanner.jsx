'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

// Sale runs through Dec 1 — expires at midnight IST Dec 2
const SALE_END = new Date('2026-12-02T00:00:00+05:30');
const SALE_HREF = '/collections/all';

// Center messages that alternate every 3.5 s
const CENTER_MESSAGES = [
  { type: 'sale' },          // "♡ BLACK FRIDAY SALE, 26 NOV – 1 DEC. SHOP THE SALE"
  { type: 'collection' },    // "INTRODUCING SECOND SKIN"
];

function getTimeLeft() {
  const diff = SALE_END - Date.now();
  if (diff <= 0) return null;
  const total = Math.floor(diff / 1000);
  return {
    d: Math.floor(total / 86400),
    h: Math.floor((total % 86400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
  };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

const TEXT = 'text-[10px] sm:text-[11px] tracking-[0.025em] font-medium uppercase';

export default function SaleBanner() {
  const [timeLeft, setTimeLeft]   = useState(null);
  const [msgIdx, setMsgIdx]       = useState(0);
  const [visible, setVisible]     = useState(true); // for fade transition

  // Countdown tick
  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  // Rotate center message every 3.5 s with a fade
  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setMsgIdx(i => (i + 1) % CENTER_MESSAGES.length);
        setVisible(true);
      }, 350);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  if (!timeLeft) return null;

  const { d, h, m, s } = timeLeft;
  const isSale = CENTER_MESSAGES[msgIdx].type === 'sale';

  const SaleMsg = () => (
    <div className="flex items-center justify-center gap-2 whitespace-nowrap">
      <span>♡</span>
      <span>Black Friday Sale,&nbsp;26 Nov – 1 Dec.</span>
      <Link href={SALE_HREF} className="underline underline-offset-2 hover:opacity-75 transition-opacity">
        Shop the Sale
      </Link>
    </div>
  );

  const CollectionMsg = () => (
    <div className="flex items-center justify-center gap-2 whitespace-nowrap">
      
      <span>Introducing&nbsp;</span>
      <Link href="/collections/second-skin" className="underline underline-offset-2 hover:opacity-75 transition-opacity">
        Second Skin
      </Link>
    </div>
  );

  const Countdown = () => (
    <div className="flex items-center gap-1 whitespace-nowrap">
      <span className="opacity-80">Ends in</span>
      <span className="ml-1.5">{pad(d)}D</span>
      <span className="opacity-30 mx-1">|</span>
      <span>{pad(h)}H</span>
      <span className="opacity-30 mx-1">|</span>
      <span>{pad(m)}M</span>
      <span className="opacity-30 mx-1">|</span>
      <span>{pad(s)}S</span>
    </div>
  );

  return (
    <div className="w-full bg-[#642c44] text-white select-none border-b border-[#4e2235]">

      {/* ── Desktop (md+): three-column ── */}
      <div className={`hidden md:grid grid-cols-3 items-center px-6 h-[35px] ${TEXT}`}>
        <div />

        {/* Rotating center */}
        <div
          className="flex justify-center transition-opacity duration-300"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {isSale ? <SaleMsg /> : <CollectionMsg />}
        </div>

        {/* Right: countdown */}
        <div className="flex items-center justify-end">
          <Countdown />
        </div>
      </div>

      {/* ── Mobile: two rows ── */}
      <div className={`flex flex-col md:hidden items-center px-4 py-[7px] gap-[5px] ${TEXT}`}>
        {/* Row 1: rotating message */}
        <div
          className="flex items-center justify-center text-center leading-tight flex-wrap gap-1.5 transition-opacity duration-300"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {isSale ? <SaleMsg /> : <CollectionMsg />}
        </div>

        {/* Row 2: countdown */}
        <div className="flex items-center justify-center gap-[6px]">
          <Countdown />
        </div>
      </div>
    </div>
  );
}
