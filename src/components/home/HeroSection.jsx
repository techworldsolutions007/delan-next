'use client';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { isSaleActive } from '@/lib/saleConfig';

const DESKTOP_VIDEO  = "https://cdn.shopify.com/videos/c/o/v/28079305312041e59798fdf5efe3493b.mp4";
const MOBILE_VIDEO   = "https://cdn.shopify.com/videos/c/o/v/4ae9b91b7548404e97e19991b1cd7bb9.mp4";
const DESKTOP_POSTER = "https://cdn.shopify.com/s/files/1/0714/4420/1639/files/frame-1.png?v=1795085728";
const MOBILE_POSTER  = "https://cdn.shopify.com/s/files/1/0714/4420/1639/files/frame-1_1.png?v=1795086326";
const SHOP_HREF      = '/collections/all';

const VIDEO_RATIO_MOBILE  = "9/16";
const VIDEO_RATIO_DESKTOP = "21/9";

function detectIOS() {
  if (typeof navigator === "undefined") return false;
  return /iPhone|iPad|iPod/i.test(navigator.userAgent || "");
}

export default function HeroSlider() {
  const [isIOS, setIsIOS]   = useState(false);
  const [poster, setPoster] = useState(DESKTOP_POSTER);
  const videoRef            = useRef(null);

  useEffect(() => {
    setIsIOS(detectIOS());
    if (window.innerWidth < 768) setPoster(MOBILE_POSTER);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const t = setTimeout(() => {
      video.muted      = true;
      video.playsInline = true;
      video.play()?.catch(() => {});
    }, isIOS ? 1500 : 500);
    return () => clearTimeout(t);
  }, [isIOS]);

  // Pause the hero while the cart drawer is open. A full-screen video decoding
  // underneath a fading scrim and a sliding panel is the most expensive thing on
  // this page, and it was competing with the drawer animation for frames.
  // Navbar dispatches cart:state-change whenever the drawer opens or closes.
  useEffect(() => {
    let pausedByCart = false;
    const onCartState = (e) => {
      const video = videoRef.current;
      if (!video) return;
      if (e.detail?.open) {
        // Don't touch a video that was never playing (autoplay blocked, iOS delay).
        if (!video.paused) { video.pause(); pausedByCart = true; }
      } else if (pausedByCart) {
        pausedByCart = false;
        video.play()?.catch(() => {});
      }
    };
    window.addEventListener('cart:state-change', onCartState);
    return () => window.removeEventListener('cart:state-change', onCartState);
  }, []);

  // Loop 3 s before the actual end so the final frames never show
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTimeUpdate = () => {
      if (video.duration && video.currentTime >= video.duration - 3) {
        video.currentTime = 0;
      }
    };
    video.addEventListener('timeupdate', onTimeUpdate);
    return () => video.removeEventListener('timeupdate', onTimeUpdate);
  }, []);

  return (
    <div
      role="region"
      aria-label="Hero"
      className="relative w-full overflow-hidden bg-neutral-900"
      style={{ aspectRatio: VIDEO_RATIO_MOBILE, height: 'auto' }}
    >
      <style>{`
        @media (min-width: 768px) {
          [aria-label="Hero"] {
            aspect-ratio: ${VIDEO_RATIO_DESKTOP} !important;
          }
        }
      `}</style>

      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        autoPlay
        preload={isIOS ? "none" : "metadata"}
        poster={poster}
        controls={false}
        disablePictureInPicture
        aria-label="Delan Black Friday hero video"
        suppressHydrationWarning
      >
        <source src={DESKTOP_VIDEO} type="video/mp4" media="(min-width: 768px)" />
        <source src={MOBILE_VIDEO}  type="video/mp4" media="(max-width: 767px)" />
        Your browser does not support the video tag.
      </video>

      {/* Gradient — concentrated at bottom where text sits */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none" />

      {/* Text overlay — anchored to bottom */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center z-10 text-white text-center px-4 pb-8 sm:pb-10 md:pb-12">
        <h1 className="sr-only">Delan Premium Women&apos;s Fashion</h1>

        {isSaleActive() && (
          <>
            {/* Eyebrow */}
            <p className="montserrat-500 text-[8px] sm:text-[9px] md:text-[11px] tracking-[0.45em] uppercase text-white/75 mb-1.5 md:mb-2">
              Flat 20% Off
            </p>

            {/* Main headline */}
            <p
              className="cormorant-garamond-300 text-white leading-none"
              style={{ fontSize: 'clamp(38px, 7vw, 88px)' }}
            >
              BLACK FRIDAY
            </p>

            {/* Dates */}
            <p className="montserrat-400 text-[8px] sm:text-[9px] md:text-[11px] tracking-[0.42em] uppercase text-white/65 mt-1.5 md:mt-2">
              26 Nov – 1 Dec
            </p>
          </>
        )}

        {/* CTA */}
        <div className={isSaleActive() ? 'mt-4 md:mt-7' : 'mt-0'}>
          <Button
            asChild
            className="montserrat-700 uppercase leading-snug tracking-[0.3em] py-5 px-5 text-[13px] md:text-[15px] border border-white bg-transparent text-white hover:bg-white hover:text-primary transition-all duration-300 shadow-lg"
          >
            <Link href={SHOP_HREF}>Shop Now</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
