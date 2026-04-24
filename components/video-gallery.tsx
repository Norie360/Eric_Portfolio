"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useState } from "react";

type Video = {
  id: string;
  title: string;
  meta: string;
};

const VIDEOS: readonly Video[] = [
  {
    id: "A16v-TA01eM",
    title: "Las Vegas AI Panel",
    meta: "Tech Alley Vegas · July 2025",
  },
  {
    id: "ySLaQIE9yz4",
    title: "Who's Got My Money",
    meta: "Tech Alley Vegas · May 2025",
  },
  {
    id: "-CriPgLLQXI",
    title: "Who's Got My Money",
    meta: "Tech Alley Vegas · November 2023",
  },
] as const;

function thumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function VideoGallery() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const lenis = useLenis();

  const close = useCallback(() => setActiveId(null), []);

  useEffect(() => {
    if (!activeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, close]);

  useEffect(() => {
    if (!activeId) return;
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [activeId, lenis]);

  return (
    <section
      aria-labelledby="videos-heading"
      className="relative bg-white py-20 sm:py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 xl:max-w-[88rem] xl:px-10 2xl:max-w-[100rem] 2xl:px-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-neutral-500 xl:text-xs">
              On Stage
            </p>
            <h2
              id="videos-heading"
              className="font-display text-5xl font-semibold tracking-tight text-neutral-950 md:text-6xl lg:text-7xl xl:text-8xl"
            >
              Talks.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-600 xl:text-base 2xl:max-w-lg 2xl:text-lg">
            Panels and conversations on building, operating, and funding new
            ventures — recorded live in Las Vegas.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((video) => (
            <li key={video.id}>
              <button
                type="button"
                onClick={() => setActiveId(video.id)}
                aria-label={`Play: ${video.title}`}
                className="group block w-full text-left focus:outline-none"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-200 ring-1 ring-black/5 transition-shadow duration-300 group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-neutral-900">
                  <img
                    src={thumb(video.id)}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 transition-opacity duration-300 group-hover:from-black/30"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
                      <svg
                        viewBox="0 0 24 24"
                        className="ml-0.5 h-6 w-6 fill-neutral-900 sm:h-7 sm:w-7"
                        aria-hidden
                      >
                        <path d="M8 5.5v13l11-6.5L8 5.5z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl">
                    {video.title}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-500">{video.meta}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {activeId && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Video player"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"
            />
            <motion.div
              className="relative z-[1] w-full max-w-5xl"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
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
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-2xl">
                <iframe
                  key={activeId}
                  src={`https://www.youtube.com/embed/${activeId}?autoplay=1&rel=0&modestbranding=1`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
