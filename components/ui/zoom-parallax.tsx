"use client";

import { useLenis } from "lenis/react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

export interface ZoomParallaxImage {
  src: string;
  alt?: string;
  /** CSS `object-position` for `object-cover` crops (e.g. `50% 35%`). */
  objectPosition?: string;
}

export interface ZoomParallaxProps {
  /** Images for the parallax stack (up to 7; scales repeat after that). */
  images: ZoomParallaxImage[];
}

export function ZoomParallax({ images }: ZoomParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  /**
   * Drive progress from Lenis scroll events instead of Motion `useScroll({ target })`.
   * Motion can enable Scroll View Timeline acceleration for targeted scroll; that path
   * updates on a different schedule than Lenis’s lerped `window` scroll and caused
   * intermittent flicker when scrolling back into this section.
   */
  const sectionProgress = useMotionValue(0);

  useEffect(() => {
    const el = container.current;
    if (!lenis || !el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const track = el.offsetHeight - vh;
      if (track <= 0) {
        sectionProgress.set(0);
        return;
      }
      /** Same geometry as `useScroll` + `["start start","end end"]` on the viewport. */
      const y = Math.min(1, Math.max(0, -rect.top / track));
      sectionProgress.set(y);
    };

    lenis.on("scroll", update);
    window.addEventListener("resize", update);
    update();

    return () => {
      lenis.off("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [lenis, sectionProgress]);

  /** Map section progress so the zoom completes before ~3/4 of the track — avoids
   *  Lenis easing never quite reaching 1.0 and removes the need for `data-lenis-prevent`
   *  (mixing Lenis + native wheel per hit-target caused boundary jitter). */
  const progress = useTransform(
    sectionProgress,
    [0, 0.74],
    [0, 1],
    { clamp: true },
  );

  const scale4 = useTransform(progress, [0, 1], [1, 4]);
  const scale5 = useTransform(progress, [0, 1], [1, 5]);
  const scale6 = useTransform(progress, [0, 1], [1, 6]);
  const scale8 = useTransform(progress, [0, 1], [1, 8]);
  const scale9 = useTransform(progress, [0, 1], [1, 9]);

  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  return (
    <div ref={container} className="relative h-[300vh]">
      <div className="sticky top-0 isolate h-screen overflow-hidden">
        {images.map(({ src, alt, objectPosition }, index) => {
          const scale = scales[index % scales.length]!;

          return (
            <motion.div
              key={`${src}-${index}`}
              style={{
                scale,
                zIndex: index,
                backfaceVisibility: "hidden",
              }}
              className={`absolute top-0 flex h-full w-full items-center justify-center transform-gpu ${index === 1 ? "[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]" : ""} ${index === 2 ? "[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]" : ""} ${index === 3 ? "[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]" : ""} ${index === 4 ? "[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]" : ""} ${index === 5 ? "[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]" : ""} ${index === 6 ? "[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]" : ""} `}
            >
              <div className="relative h-[25vh] w-[25vw]">
                <img
                  src={src || "/gallery-hero.png"}
                  alt={alt ?? `Parallax image ${index + 1}`}
                  className="h-full w-full object-cover"
                  style={
                    objectPosition
                      ? { objectPosition }
                      : undefined
                  }
                  loading="eager"
                  decoding="async"
                  fetchPriority={index === 0 ? "high" : undefined}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
