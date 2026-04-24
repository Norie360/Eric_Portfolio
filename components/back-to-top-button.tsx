"use client";

import { useLenis } from "lenis/react";
import { useCallback } from "react";

export function BackToTopButton() {
  const lenis = useLenis();

  const handleClick = useCallback(() => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [lenis]);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className="group flex w-full items-center justify-between gap-6 border-b border-white/10 py-6 text-left text-white/80 transition-colors hover:text-white focus:outline-none focus-visible:text-white"
    >
      <span className="font-display text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
        Back to top
      </span>
      <span
        aria-hidden
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white sm:h-12 sm:w-12"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 sm:h-5 sm:w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </span>
    </button>
  );
}
