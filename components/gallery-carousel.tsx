"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useCallback, useState } from "react";

import { openCalendly } from "@/lib/calendly";

type Card = {
  src: string;
  alt: string;
  rotate: number;
  /** horizontal offset from container center, in vw */
  dxVw: number;
  /** vertical offset from container center, in vw */
  dyVw: number;
};

const CARDS: readonly Card[] = [
  { src: "/parallax/layer-1.png", alt: "", rotate: -22, dxVw: -22, dyVw: 3 },
  { src: "/parallax/layer-2.png", alt: "", rotate: -13, dxVw: -13, dyVw: -1 },
  { src: "/parallax/layer-3.png", alt: "", rotate: -5, dxVw: -4, dyVw: -3 },
  { src: "/parallax/layer-4.png", alt: "", rotate: 5, dxVw: 4, dyVw: -3 },
  { src: "/parallax/layer-5.png", alt: "", rotate: 13, dxVw: 13, dyVw: -1 },
  { src: "/parallax/layer-6.png", alt: "", rotate: 22, dxVw: 22, dyVw: 3 },
] as const;

export function GalleryCarousel() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const handleBook = useCallback(() => {
    openCalendly();
  }, []);

  return (
    <section
      aria-labelledby="consulting-heading"
      data-cursor-theme="dark"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-1/4 top-1/4 h-[60%] w-[60%] rounded-full bg-white/[0.04] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-1/4 bottom-1/4 h-[60%] w-[60%] rounded-full bg-white/[0.03] blur-3xl"
      />

      <div className="relative z-40 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-8 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/60 sm:px-8 sm:pt-10 sm:text-xs xl:max-w-[88rem] xl:px-12">
        <span>Eric Harris — Consulting</span>
        <button
          type="button"
          onClick={handleBook}
          className="hidden text-white/70 transition hover:text-white sm:inline"
        >
          Book →
        </button>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center px-4 pb-10 pt-16 sm:pb-14 sm:pt-20 md:pt-24">
        <div className="relative w-full">
          <div className="relative mx-auto h-[230px] w-full max-w-6xl sm:h-[290px] md:h-[360px] lg:h-[420px]">
            {CARDS.map((c, i) => (
              <div
                key={c.src}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `calc(50% + ${c.dxVw}vw)`,
                  top: `calc(50% + ${c.dyVw}vw)`,
                  zIndex: activeIdx === i ? 50 : i + 1,
                }}
                onMouseEnter={() => setActiveIdx(i)}
                onMouseLeave={() =>
                  setActiveIdx((cur) => (cur === i ? null : cur))
                }
              >
                <motion.div
                  initial={{ opacity: 0, y: 140, rotate: 0, scale: 0.65 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotate: c.rotate,
                    scale: 1,
                  }}
                  whileHover={{
                    y: -22,
                    rotate: 0,
                    scale: 1.07,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{
                    duration: 1.1,
                    delay: 0.2 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ width: "clamp(112px, 13vw, 184px)" }}
                  className="aspect-[4/5] cursor-pointer overflow-hidden rounded-xl bg-neutral-900 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
                >
                  <Image
                    src={c.src}
                    alt={c.alt}
                    width={400}
                    height={500}
                    sizes="(min-width: 1280px) 184px, (min-width: 640px) 150px, 120px"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>
            ))}
          </div>

          <h2
            id="consulting-heading"
            className="pointer-events-none relative z-20 -mt-20 text-center font-display text-[clamp(2.75rem,9vw,8.5rem)] font-bold uppercase leading-[0.92] tracking-tight text-white sm:-mt-24 md:-mt-32 lg:-mt-40"
          >
            Let&apos;s build
            <br />
            <span className="italic font-medium">something</span>
            <br />
            worth shipping.
          </h2>
        </div>
      </div>

      <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-5 pb-12 sm:px-8 sm:pb-16 md:flex-row md:items-end md:justify-between xl:max-w-[88rem] xl:px-12 xl:pb-20">
        <p className="max-w-md text-center text-sm leading-relaxed text-white/60 sm:text-base md:text-left">
          Strategy, product, and operating help for founders building in
          health-tech, AI, and the harder corners of consumer hardware.
        </p>
        <div className="flex flex-col items-center gap-3 md:items-end">
          <button
            type="button"
            onClick={handleBook}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-neutral-950 transition hover:bg-white/90 sm:text-base"
          >
            Book a consulting call
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </button>
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/40">
            Available worldwide · Remote first
          </p>
        </div>
      </div>
    </section>
  );
}
