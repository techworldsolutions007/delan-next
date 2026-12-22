'use client';
// src/components/Marquee.jsx
import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const PercentIcon = "/icons/percent.svg";
const FreeDeliveryIcon = "/icons/free-delivery.svg";
const SecureIcon = "/icons/securecard.png";

const BRAND = "var(--brand-642, #642c44)";

const DEFAULT_ITEMS = [
  {
    icon: PercentIcon,
    text: "End Of Season Sale · Flat 20% Off Sitewide",
  },
  {
    icon: FreeDeliveryIcon,
    text: "Free Delivery Above ₹1999",
  },
  {
    icon: SecureIcon,
    text: "Secure Payments & COD Available",
  },
];



export default function Marquee({
  items = DEFAULT_ITEMS,
  speed = 35, // seconds for one full loop
  gap = "1.25rem", // space between badges
  pauseOnHover = true, // pauses animation on hover
}) {
  // Make multiple copies for seamless continuous loop
  const lane = [...items, ...items, ...items, ...items, ...items, ...items];

  return (
    <div
      className="relative w-full overflow-hidden border-b h-[35px] flex items-center"
      style={{ backgroundColor: BRAND }}
      role="region"
      aria-label="Store promotions"
    >
      {/* Group to allow pause-on-hover via Tailwind arbitrary property */}
      <div
        className={`group mx-auto max-w-[1400px] px-3 py-0 sm:px-6`}
        style={{ ["--dur"]: `${speed}s`, ["--gap"]: gap }}
      >
        {/* Lane */}
        <div
          className={[
            "flex w-max items-center",
            "motion-reduce:animate-none",
          ].join(" ")}
          style={{
            gap: `var(--gap)`,
            animation: `marquee var(--dur) linear infinite`,
            willChange: "transform",
            ...(pauseOnHover ? { ["--paused"]: "paused" } : {}),
          }}
        >
          {lane.map((item, i) => (
            <Badge
              key={`${item.text}-${i}`}
              className="whitespace-nowrap text-[10px] sm:text-[11px] text-white font-medium bg-transparent border-0 px-2 py-0.5 flex items-center gap-1.5 tracking-[0.025em] uppercase"
            >
              <Image
                src={item.icon}
                alt=""
                width={14}
                height={14}
                className={item.icon === FreeDeliveryIcon ? "w-4 h-4 sm:w-5 sm:h-5 brightness-0 invert" : "w-3 h-3 sm:w-3.5 sm:h-3.5"}
              />
              {item.text}
            </Badge>
          ))}
        </div>

        {/* Pause on hover (via arbitrary property) */}
        {pauseOnHover && (
          <style>{`
            .group:hover > div[style*="marquee"] { animation-play-state: paused; }
          `}</style>
        )}
      </div>

      {/* Keyframes (scopes to this file) */}
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes marquee { from { transform: none; } to { transform: none; } }
        }
      `}</style>
    </div>
  );
}
