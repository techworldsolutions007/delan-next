'use client';
import Link from 'next/link';
import { isSaleActive } from '@/lib/saleConfig';

const ITEMS = [
  '26 Nov – 1 Dec',
  '20% Off',
  'Shop the Sale',
  'BLACK FRIDAY',
];

// Six copies → seamless infinite loop
const LANE = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

const SEP = (
  <span className="mx-5 opacity-25 text-[8px]" aria-hidden="true">✦</span>
);

export default function BlackFridayStrip() {
  if (!isSaleActive()) return null;

  return (
    <div
      className="w-full overflow-hidden bg-[#642c44] border-y border-[#4e2235] py-[9px]"
      role="region"
      aria-label="Black Friday sale details"
    >
      <style>{`
        @keyframes bf-strip-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .bf-strip-lane {
          animation: bf-strip-scroll 28s linear infinite;
          will-change: transform;
        }
        .bf-strip-lane:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .bf-strip-lane { animation: none; }
        }
      `}</style>

      <div className="bf-strip-lane flex w-max items-center">
        {LANE.map((item, i) => (
          <span
            key={i}
            className="montserrat-500 text-[10px] sm:text-[11px] tracking-[0.025em] uppercase text-white/70 whitespace-nowrap"
          >
            {i === 2 || (i % ITEMS.length === 2) ? (
              <Link
                href="/collections/all"
                className="hover:text-white transition-colors"
              >
                {item}
              </Link>
            ) : (
              item
            )}
            {SEP}
          </span>
        ))}
      </div>
    </div>
  );
}
