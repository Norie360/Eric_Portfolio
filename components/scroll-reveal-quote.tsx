"use client";

import type { MotionValue } from "motion/react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

type QuoteSegment = {
  readonly text: string;
  readonly bold?: boolean;
  readonly italic?: boolean;
  readonly trailingSpace?: boolean;
};

const WORD_SEGMENTS: readonly QuoteSegment[] = [
  { text: "Founder," },
  { text: "Inventor," },
  { text: "Speaker," },
  { text: "Author." },
  { text: "Currently" },
  { text: "Building" },
  { text: "health" },
  { text: "tech" },
  { text: "for" },
  { text: "12M+", bold: true, italic: true, trailingSpace: true },
  { text: "wheelchair" },
  { text: "users" },
  { text: "relying" },
  { text: "on" },
  { text: "home" },
  { text: "healthcare." },
];

const WORD_COUNT = WORD_SEGMENTS.length;

function QuoteWord({
  word,
  bold,
  italic,
  trailingSpace,
  index,
  scrollYProgress,
}: {
  word: string;
  bold?: boolean;
  italic?: boolean;
  trailingSpace?: boolean;
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  const start = index / WORD_COUNT;
  const end = (index + 1) / WORD_COUNT;
  const opacity = useTransform(
    scrollYProgress,
    [start, end],
    [0, 1],
    { clamp: true },
  );
  const y = useTransform(
    scrollYProgress,
    [start, end],
    [-28, 0],
    { clamp: true },
  );

  return (
    <motion.span
      className={`inline-block ${bold ? "font-bold" : "font-medium"} ${italic ? "italic" : ""} ${trailingSpace ? "mr-3 sm:mr-4 md:mr-5 lg:mr-6" : ""}`}
      style={{ opacity, y }}
    >
      {word}
    </motion.span>
  );
}

export function ScrollRevealQuote() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const revealProgress = useTransform(
    sectionProgress,
    [0, 0.55],
    [0, 1],
    { clamp: true },
  );

  return (
    <section
      ref={sectionRef}
      className="bg-[#f9f9f9] px-4 py-24 sm:px-6 sm:py-32 md:py-40 xl:px-10 2xl:px-14 min-[1800px]:px-20"
    >
      <div className="mx-auto flex w-full max-w-6xl justify-center xl:max-w-7xl 2xl:max-w-[90rem] min-[1800px]:max-w-[100rem]">
        <blockquote className="flex max-w-[min(95%,52rem)] flex-wrap justify-center gap-x-2 gap-y-1 text-center text-2xl font-medium leading-[1.15] tracking-tight text-neutral-800 sm:gap-x-2.5 sm:text-3xl sm:leading-tight md:text-4xl md:leading-[1.12] lg:text-5xl lg:leading-[1.08] xl:max-w-[min(95%,60rem)] xl:text-6xl 2xl:max-w-[min(95%,68rem)] 2xl:text-7xl 2xl:leading-[1.06]">
          {WORD_SEGMENTS.map((segment, i) => (
            <QuoteWord
              key={`${i}-${segment.text}`}
              bold={segment.bold}
              italic={segment.italic}
              trailingSpace={segment.trailingSpace}
              index={i}
              scrollYProgress={revealProgress}
              word={segment.text}
            />
          ))}
        </blockquote>
      </div>
    </section>
  );
}
