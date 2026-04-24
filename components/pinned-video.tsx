"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const TRANSITION = { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const };

export function PinnedVideo() {
  const placeholderRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(true);
  const [isPinned, setIsPinned] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const togglePlayback = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.muted = false;
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(() => {});
      });
    } else {
      v.pause();
    }
  };

  const top = useMotionValue(0);
  const left = useMotionValue(0);
  const width = useMotionValue(0);
  const height = useMotionValue(0);
  const radius = useMotionValue(16);

  useEffect(() => {
    const v = videoRef.current;
    const target = placeholderRef.current;
    if (!v || !target) return;

    let hasStarted = false;

    const startPlayback = async () => {
      if (hasStarted) return;
      hasStarted = true;
      try {
        await v.play();
      } catch {
        v.muted = true;
        try {
          await v.play();
        } catch {
          hasStarted = false;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            startPlayback();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    observer.observe(target);

    const unmute = async () => {
      v.muted = false;
      if (!v.paused) return;
      try {
        await v.play();
      } catch {
        // ignore
      }
    };

    window.addEventListener("pointerdown", unmute, { once: true });
    window.addEventListener("keydown", unmute, { once: true });
    window.addEventListener("touchstart", unmute, { once: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("pointerdown", unmute);
      window.removeEventListener("keydown", unmute);
      window.removeEventListener("touchstart", unmute);
    };
  }, []);

  useLayoutEffect(() => {
    let raf = 0;
    let lastPinned: boolean | null = null;
    let activeAnims: ReturnType<typeof animate>[] = [];

    const stopAnims = () => {
      activeAnims.forEach((a) => a.stop());
      activeAnims = [];
    };

    const update = () => {
      raf = 0;
      const el = placeholderRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const shouldPin = r.bottom < vh * 0.25;

      if (shouldPin) {
        const margin = vw < 640 ? 12 : 20;
        const pinnedW = Math.min(vw < 640 ? vw * 0.5 : 340, vw - margin * 2);
        const pinnedH = (pinnedW * 9) / 16;
        const pinnedTop = vh - pinnedH - margin;
        const pinnedLeft = vw - pinnedW - margin;

        if (lastPinned !== true) {
          stopAnims();
          activeAnims = [
            animate(top, pinnedTop, TRANSITION),
            animate(left, pinnedLeft, TRANSITION),
            animate(width, pinnedW, TRANSITION),
            animate(height, pinnedH, TRANSITION),
            animate(radius, 14, TRANSITION),
          ];
          lastPinned = true;
          setIsPinned(true);
        } else {
          top.set(pinnedTop);
          left.set(pinnedLeft);
          width.set(pinnedW);
          height.set(pinnedH);
        }
      } else {
        if (lastPinned === true) {
          stopAnims();
          activeAnims = [
            animate(top, r.top, TRANSITION),
            animate(left, r.left, TRANSITION),
            animate(width, r.width, TRANSITION),
            animate(height, r.height, TRANSITION),
            animate(radius, 20, TRANSITION),
          ];
          lastPinned = false;
          setIsPinned(false);
          setDismissed((wasDismissed) => {
            if (wasDismissed) {
              const v = videoRef.current;
              if (v && v.paused) {
                v.play().catch(() => {
                  v.muted = true;
                  v.play().catch(() => {});
                });
              }
            }
            return false;
          });
        } else {
          top.set(r.top);
          left.set(r.left);
          width.set(r.width);
          height.set(r.height);
          if (lastPinned === null) radius.set(20);
        }
      }

      if (lastPinned === null) lastPinned = shouldPin;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    setReady(true);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      stopAnims();
    };
  }, [top, left, width, height, radius]);

  return (
    <section className="bg-[#f9f9f9] px-4 pb-20 sm:px-6 sm:pb-28 md:pb-32">
      <div className="mx-auto w-full max-w-5xl">
        <div
          ref={placeholderRef}
          aria-hidden
          className="aspect-video w-full"
        />
      </div>

      <motion.div
        className="group fixed z-40 cursor-pointer overflow-hidden bg-black shadow-2xl"
        style={{
          top,
          left,
          width,
          height,
          borderRadius: radius,
          opacity: ready && !dismissed ? 1 : 0,
          pointerEvents: ready && !dismissed ? "auto" : "none",
        }}
        onClick={togglePlayback}
        role="button"
        aria-label={paused ? "Play video" : "Pause video"}
        tabIndex={dismissed ? -1 : 0}
        aria-hidden={dismissed}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            togglePlayback();
          }
        }}
      >
        <video
          ref={videoRef}
          src="/pinned-hero.webm"
          loop
          playsInline
          preload="auto"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          className="pointer-events-none h-full w-full object-cover"
        />
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-200 ${
            paused ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-lg sm:h-16 sm:w-16">
            {paused ? (
              <svg
                viewBox="0 0 24 24"
                className="ml-0.5 h-6 w-6 fill-neutral-900 sm:h-7 sm:w-7"
                aria-hidden
              >
                <path d="M8 5.5v13l11-6.5L8 5.5z" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 fill-neutral-900 sm:h-7 sm:w-7"
                aria-hidden
              >
                <rect x="6.5" y="5" width="3.5" height="14" rx="0.5" />
                <rect x="14" y="5" width="3.5" height="14" rx="0.5" />
              </svg>
            )}
          </div>
        </div>
        {isPinned && (
          <button
            type="button"
            aria-label="Close video"
            onClick={(e) => {
              e.stopPropagation();
              videoRef.current?.pause();
              setDismissed(true);
            }}
            className="absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-900 shadow-md ring-1 ring-black/10 transition hover:scale-105 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-9 sm:w-9"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </motion.div>
    </section>
  );
}
