"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { CALENDLY_OPEN_EVENT } from "@/lib/calendly";

const CONTACT = {
  email: "eric@canarymedtech.com",
  phone: "+1 (704) 200-7185",
  phoneHref: "+17042007185",
  location: "United States — available worldwide",
  hours: "We usually respond within one to two business days.",
} as const;

const CALENDLY_USER = "eharris04";

const CALENDLY_EVENT_SLUG = process.env.NEXT_PUBLIC_CALENDLY_EVENT_SLUG ?? "";

function buildCalendlyIframeSrc(): string {
  const params = new URLSearchParams({
    embed_type: "Inline",
    hide_landing_page_details: "1",
    hide_gdpr_banner: "1",
  });
  params.set("embed_domain", window.location.host);
  const path = CALENDLY_EVENT_SLUG
    ? `${CALENDLY_USER}/${CALENDLY_EVENT_SLUG}`
    : CALENDLY_USER;
  return `https://calendly.com/${path}?${params.toString()}`;
}

export function ContactCalendlySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    setIframeSrc(buildCalendlyIframeSrc());
  }, []);

  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(CALENDLY_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CALENDLY_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeModal]);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-neutral-200 bg-[#fafafa] px-5 py-20 text-neutral-900 sm:px-8 md:py-28 xl:px-12 2xl:px-16 min-[1800px]:px-20"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl">
        <p className="mb-3 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-neutral-500 xl:text-xs">
          Contact
        </p>
        <h2
          id="contact-heading"
          className="font-display text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl xl:text-5xl 2xl:text-6xl"
        >
          Get in touch
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 xl:max-w-2xl xl:text-base 2xl:max-w-3xl 2xl:text-lg">
          Reach out by email or phone, or book a time directly. For new
          projects, a short call is often the fastest way to align on scope and
          timing.
        </p>

        <div className="mt-10 grid gap-8 border-y border-neutral-200 py-10 sm:grid-cols-2 xl:gap-x-12 2xl:gap-x-16">
          <div>
            <h3 className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Email
            </h3>
            <p className="mt-2">
              <a
                className="text-base font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 xl:text-lg 2xl:text-xl"
                href={`mailto:${CONTACT.email}`}
              >
                {CONTACT.email}
              </a>
            </p>
          </div>
          <div>
            <h3 className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Phone
            </h3>
            <p className="mt-2">
              <a
                className="text-base font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 xl:text-lg 2xl:text-xl"
                href={`tel:${CONTACT.phoneHref}`}
              >
                {CONTACT.phone}
              </a>
            </p>
          </div>
          <div>
            <h3 className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Location
            </h3>
            <p className="mt-2 text-base text-neutral-800 xl:text-lg 2xl:text-xl">
              {CONTACT.location}
            </p>
          </div>
          <div>
            <h3 className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Availability
            </h3>
            <p className="mt-2 text-base leading-relaxed text-neutral-800 xl:text-lg 2xl:text-xl">
              {CONTACT.hours}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h3 className="font-display text-xl font-semibold tracking-tight text-neutral-950 xl:text-2xl 2xl:text-3xl">
              Book a conversation
            </h3>
            <p className="mt-3 text-sm text-neutral-600 xl:text-base 2xl:text-lg">
              For partners, operators, and anyone serious about building in
              health-tech or learning from three decades inside Microsoft, the
              U.S. Army, and regulated enterprise — pick a time directly.
            </p>
          </div>
          <button
            type="button"
            onClick={openModal}
            className="group inline-flex items-center justify-center gap-2 self-start rounded-full bg-neutral-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 sm:self-end sm:text-base"
          >
            Schedule a call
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
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Book a conversation with Eric Harris"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={closeModal}
              className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
            />
            <motion.div
              className="relative z-[1] flex h-full max-h-[min(92vh,860px)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl xl:max-w-4xl"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
            >
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3 sm:px-6">
                <div>
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-neutral-500">
                    Schedule
                  </p>
                  <p className="font-display text-base font-semibold text-neutral-950 sm:text-lg">
                    Book a conversation
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div className="relative flex-1 bg-white">
                {iframeSrc ? (
                  <iframe
                    title="Book a call with Eric Harris"
                    src={iframeSrc}
                    className="absolute inset-0 h-full w-full border-0"
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center bg-neutral-100 text-sm text-neutral-500"
                    aria-hidden
                  >
                    Loading calendar…
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
