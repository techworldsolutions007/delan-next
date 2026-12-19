'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const TEXT = 'text-[10px] sm:text-[11px] tracking-[0.025em] font-medium uppercase';

const MSGS = [
  { label: '♡ New Customer? Get 10% Off · Use Code DELANFAMILY', href: null },
  { label: 'Free Delivery Above ₹1999', href: null },
  { label: 'Introducing Second Skin', href: '/collections/second-skin' },
];

export default function SaleBanner() {
  const [idx, setIdx]         = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % MSGS.length);
        setVisible(true);
      }, 350);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const msg = MSGS[idx];

  return (
    <div className="w-full bg-[#642c44] text-white select-none border-b border-[#4e2235]">
      <div
        className={`flex items-center justify-center px-6 h-[35px] transition-opacity duration-300 ${TEXT}`}
        style={{ opacity: visible ? 1 : 0 }}
      >
        {msg.href ? (
          <Link href={msg.href} className="underline underline-offset-2 hover:opacity-75 transition-opacity">
            {msg.label}
          </Link>
        ) : (
          <span>{msg.label}</span>
        )}
      </div>
    </div>
  );
}
