'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SALE_END, isSaleActive } from '@/lib/saleConfig';

const SALE_HREF = '/collections/all';

const TEXT = 'text-[10px] sm:text-[11px] tracking-[0.025em] font-medium uppercase';

// ── Non-sale announcement messages (shown after Black Friday ends) ──
const POST_SALE_MSGS = [
  { label: '♡ New Customer? Get 10% Off — Use Code DELANFAMILY', href: null },
  { label: 'Free Delivery Above ₹1999', href: null },
  { label: 'Introducing Second Skin', href: '/collections/second-skin' },
];

function PostSaleBanner() {
  const [idx, setIdx]         = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % POST_SALE_MSGS.length);
        setVisible(true);
      }, 350);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const msg = POST_SALE_MSGS[idx];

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

// ── Sale countdown helpers ──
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

function pad(n) { return String(n).padStart(2, '0'); }

const CENTER_MESSAGES = [
  { type: 'sale' },
  { type: 'collection' },
];

export default function SaleBanner() {
  const [saleActive, setSaleActive] = useState(true);
  const [timeLeft, setTimeLeft]     = useState(null);
  const [msgIdx, setMsgIdx]         = useState(0);
  const [visible, setVisible]       = useState(true);

  // Check sale status on mount and update every second
  useEffect(() => {
    setSaleActive(isSaleActive());
    setTimeLeft(getTimeLeft());

    const id = setInterval(() => {
      const active = isSaleActive();
      setSaleActive(active);
      setTimeLeft(active ? getTimeLeft() : null);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Rotate center message every 3.5 s
  useEffect(() => {
    if (!saleActive) return;
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setMsgIdx(i => (i + 1) % CENTER_MESSAGES.length);
        setVisible(true);
      }, 350);
    }, 3500);
    return () => clearInterval(id);
  }, [saleActive]);

  if (!saleActive) return <PostSaleBanner />;
  if (!timeLeft) return <PostSaleBanner />;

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

        <div
          className="flex justify-center transition-opacity duration-300"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {isSale ? <SaleMsg /> : <CollectionMsg />}
        </div>

        <div className="flex items-center justify-end">
          <Countdown />
        </div>
      </div>

      {/* ── Mobile: two rows ── */}
      <div className={`flex flex-col md:hidden items-center px-4 py-[7px] gap-[5px] ${TEXT}`}>
        <div
          className="flex items-center justify-center text-center leading-tight flex-wrap gap-1.5 transition-opacity duration-300"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {isSale ? <SaleMsg /> : <CollectionMsg />}
        </div>

        <div className="flex items-center justify-center gap-[6px]">
          <Countdown />
        </div>
      </div>
    </div>
  );
}
