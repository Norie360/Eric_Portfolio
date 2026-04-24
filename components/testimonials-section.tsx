"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useCallback, useId, useRef, useState } from "react";

import { TESTIMONIALS, type Testimonial } from "@/lib/testimonials";
import { cn } from "@/lib/utils";

const TEXT_PREVIEW_CHARS = 320;

function TestimonialCard({
  item,
  index,
  sectionInView,
}: {
  item: Testimonial;
  index: number;
  sectionInView: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const needsToggle = item.text.length > TEXT_PREVIEW_CHARS;
  const displayText =
    needsToggle && !expanded
      ? `${item.text.slice(0, TEXT_PREVIEW_CHARS).trim()}…`
      : item.text;
  const toggle = useCallback(() => {
    setExpanded((v) => !v);
  }, []);

  const labelId = useId();
  const bodyId = useId();

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={sectionInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      aria-labelledby={labelId}
      className={cn(
        "group flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform",
        "hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-[0_12px_40px_-18px_rgba(0,0,0,0.12)]",
      )}
    >
      <div className="flex gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-neutral-200/80 transition-[box-shadow] duration-300 group-hover:ring-neutral-300">
          <Image
            src={item.imageUrl}
            alt={`Portrait of ${item.name}`}
            width={112}
            height={112}
            className="h-full w-full object-cover"
            sizes="56px"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3
            id={labelId}
            className="font-display text-base font-semibold tracking-tight text-neutral-950"
          >
            {item.name}
          </h3>
          {item.role ? (
            <p className="mt-1 text-xs leading-snug text-neutral-500 xl:text-[0.8125rem]">
              {item.role}
            </p>
          ) : null}
        </div>
      </div>

      <p
        id={bodyId}
        className="mt-4 flex-1 text-sm leading-relaxed text-neutral-600 xl:text-[0.9375rem]"
      >
        {displayText}
      </p>

      {needsToggle ? (
        <button
          type="button"
          onClick={toggle}
          className="mt-3 self-start cursor-pointer text-xs font-semibold uppercase tracking-[0.14em] text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition hover:decoration-neutral-900"
          aria-expanded={expanded}
          aria-controls={bodyId}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      ) : null}
    </motion.article>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-12% 0px" });

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-neutral-200 bg-white px-5 py-16 text-neutral-900 sm:px-8 md:py-20 xl:px-12 2xl:px-16 min-[1800px]:px-20"
    >
      <div className="mx-auto w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl min-[1800px]:max-w-[90rem]">
        <p className="mb-3 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-neutral-500 xl:text-xs">
          Recommendations
        </p>
        <h2
          id="testimonials-heading"
          className="font-display text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl xl:text-5xl 2xl:text-6xl"
        >
          What collaborators say
        </h2>
     

        <ul className="mt-10 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 xl:grid-cols-6 xl:gap-6">
          {TESTIMONIALS.map((item, index) => (
            <li
              key={item.id}
              className={cn(
                index < 3 ? "xl:col-span-2" : "xl:col-span-3",
                "[&:last-child:nth-child(odd)]:sm:col-span-2 [&:last-child:nth-child(odd)]:sm:mx-auto [&:last-child:nth-child(odd)]:sm:max-w-lg",
              )}
            >
              <TestimonialCard
                item={item}
                index={index}
                sectionInView={inView}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
