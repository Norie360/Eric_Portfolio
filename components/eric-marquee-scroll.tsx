"use client";

import { useEffect, useRef } from "react";

/** Time for one full loop (same order of magnitude as previous CSS animation). */
const LOOP_MS = 220_000;

const MARQUEE_GAP = " · ";

function MarqueeStrip() {
  const items = Array.from({ length: 16 }, (_, i) => (
    <span
      key={i}
      className="font-display inline-block shrink-0 pr-[0.25em] text-[clamp(2.85rem,15vw,9.25rem)] font-black leading-none tracking-[-0.045em] text-white"
    >
      ERIC HARRIS
      <span className="font-display font-black text-white/90">{MARQUEE_GAP}</span>
    </span>
  ));
  return <div className="flex shrink-0 items-baseline whitespace-nowrap">{items}</div>;
}

export function EricMarqueeScroll() {
  const trackRef = useRef<HTMLDivElement>(null);
  const halfRef = useRef(1);
  const rafRef = useRef(0);
  const t0Ref = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.marginLeft = "0";
      return;
    }

    const measure = () => {
      halfRef.current = Math.max(1, el.scrollWidth / 2);
    };
    measure();

    const ro = new ResizeObserver(() => measure());
    ro.observe(el);

    t0Ref.current = performance.now();
    const tick = (now: number) => {
      const half = halfRef.current;
      const elapsed = (now - t0Ref.current) % LOOP_MS;
      const shift = (elapsed / LOOP_MS) * half;
      el.style.marginLeft = `-${shift}px`;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className="eric-marquee pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-white"
      aria-hidden
    >
      {/*
        Same blend stack as the Founder line: `eric-marquee` on this wrapper.
        Do not use transform or will-change here or on the scrolling track — they
        create compositing layers so mix-blend-mode no longer sees the portrait
        and the type reads as flat white. Vertical nudge uses margin instead.
      */}
      <div className="-mt-[min(14vh,7rem)] w-full overflow-x-hidden sm:-mt-[min(16vh,8.25rem)] md:-mt-[min(17vh,8.75rem)]">
        <div ref={trackRef} className="flex w-max">
          <MarqueeStrip />
          <MarqueeStrip />
        </div>
      </div>
    </div>
  );
}
