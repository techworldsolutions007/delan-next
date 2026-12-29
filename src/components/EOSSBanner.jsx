'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const SALE_END = new Date('2027-01-01T00:00:00+05:30').getTime();
const pad = n => String(n).padStart(2, '0');

function getLeft() {
  const ms = SALE_END - Date.now();
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

function Seg({ val, label }) {
  return (
    <>
      <span className="text-white/25 mx-[3px]">|</span>
      <span className="text-white font-bold tracking-[0.05em]">
        {pad(val ?? 0)}<span className="text-[7.5px] font-normal text-white/55 ml-[1.5px]">{label}</span>
      </span>
    </>
  );
}

export default function EOSSBanner() {
  const [t, setT] = useState(null);

  useEffect(() => {
    setT(getLeft());
    const id = setInterval(() => {
      const next = getLeft();
      setT(next);
      if (!next) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full bg-[#642c44] border-b border-[#4e2235] text-white select-none">
      <div className="flex flex-col items-center justify-center gap-[3px] py-[6px] px-4">
        {/* Row 1 — sale label */}
        <p className="flex items-center gap-2 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-semibold text-white/90">
          <span>End Of Season Sale · Flat 20% Off Sitewide</span>
          <span className="hidden sm:inline text-white/25">·</span>
          <Link
            href="/collections/second-skin"
            className="hidden sm:inline text-[8px] tracking-[0.18em] text-white/50 hover:text-white underline underline-offset-2 transition-colors duration-200"
          >
            Shop the Sale
          </Link>
        </p>
        {/* Row 2 — countdown */}
        <p className="flex items-center text-[9px] sm:text-[10px] tracking-[0.1em] uppercase font-medium">
          <span className="text-white/45 tracking-[0.18em] text-[8.5px] sm:text-[9.5px]">Ends in</span>
          <Seg val={t?.d} label="D" />
          <Seg val={t?.h} label="H" />
          <Seg val={t?.m} label="M" />
          <Seg val={t?.s} label="S" />
        </p>
      </div>
    </div>
  );
}
