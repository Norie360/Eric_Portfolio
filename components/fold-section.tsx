"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const FOLD_FACTS = [
  { label: "Founder", value: "Canary Medtech" },
  { label: "Building", value: "Since 2022" },
  { label: "For", value: "12M+ wheelchair users" },
] as const;

export function FoldSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15% 0px" });

  return (
    <section
      ref={sectionRef}
      id="fold"
      aria-labelledby="fold-heading"
      data-cursor-theme="dark"
      className="relative overflow-hidden bg-[#0a0a0a] text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.045),transparent_65%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 md:py-36 xl:max-w-[88rem] xl:px-12 xl:py-40 2xl:max-w-[100rem]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between border-b border-white/10 pb-5 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-white/45 sm:text-xs"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden className="relative flex h-2 w-2 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e]/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_10px_rgba(34,197,94,0.9),0_0_22px_rgba(34,197,94,0.55)]" />
            </span>
            Currently Building
          </div>
          <span>2022 — Present</span>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-end xl:gap-x-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-8"
          >
            <Image
              src="/fold-logo-v2.jpg"
              alt="Fold by Canary Medtech"
              width={1024}
              height={661}
              priority
              unoptimized
              className="h-14 w-auto sm:h-16 md:h-20"
            />

            <h2
              id="fold-heading"
              className="font-display mt-10 max-w-3xl text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl 2xl:text-[5.5rem]"
            >
              The wheelchair scale,
              <span className="text-white/55"> reimagined for the home.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-4"
          >
            <p className="text-base leading-relaxed text-white/65 xl:text-lg">
              Eric is the founder of{" "}
              <span className="text-white">Canary Medtech</span> and has been
              building <span className="text-white">Fold</span> since 2022 —
              clinical-grade weight measurement that finally meets people where
              they live.
            </p>
            <a
              href="https://canarymedtech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-white/90 transition hover:text-white"
            >
              <span className="border-b border-white/40 pb-1 transition-colors group-hover:border-white">
                Visit Canary Medtech
              </span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 1,
            delay: 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mt-16 sm:mt-20 lg:mt-24"
        >
          <div className="overflow-hidden rounded-xl bg-black ring-1 ring-white/10 sm:rounded-2xl">
            <video
              src="/fold.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="block h-full w-full object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/5 sm:rounded-2xl" />
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 grid grid-cols-1 border-t border-white/10 sm:mt-16 sm:grid-cols-3 sm:divide-x sm:divide-white/10"
        >
          {FOLD_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-2 py-6 sm:px-8 sm:py-7 sm:first:pl-0 sm:last:pr-0"
            >
              <dt className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-white/40">
                {fact.label}
              </dt>
              <dd className="font-display text-xl font-medium tracking-tight text-white sm:text-2xl xl:text-3xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
