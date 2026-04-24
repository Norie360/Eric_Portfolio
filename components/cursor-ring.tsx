"use client";

import { useEffect, useRef, useState } from "react";

/** Lower = more lag before the ring catches up. */
const LERP = 0.11;
const SIZE = 44;
const HALF = SIZE / 2;

export function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const rafId = useRef(0);
  const darkRef = useRef(false);
  const [active, setActive] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActive(fine && !reduce);
  }, []);

  useEffect(() => {
    if (!active) return;
    const el = ringRef.current;
    if (!el) return;

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    pos.current = { x: cx, y: cy };
    target.current = { x: cx, y: cy };
    el.style.transform = `translate3d(${cx - HALF}px, ${cy - HALF}px, 0)`;

    const updateTheme = (x: number, y: number) => {
      const under = document.elementFromPoint(x, y);
      const themed = under?.closest("[data-cursor-theme]") as
        | HTMLElement
        | null;
      const isDark = themed?.dataset.cursorTheme === "dark";
      if (isDark !== darkRef.current) {
        darkRef.current = isDark;
        setDark(isDark);
      }
    };

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      el.style.opacity = "1";
      updateTheme(e.clientX, e.clientY);
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    const onScroll = () => {
      updateTheme(target.current.x, target.current.y);
    };

    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * LERP;
      pos.current.y += (target.current.y - pos.current.y) * LERP;
      el.style.transform = `translate3d(${pos.current.x - HALF}px, ${pos.current.y - HALF}px, 0)`;
      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden
      className={`pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border opacity-0 transition-colors duration-200 will-change-transform ${dark ? "border-white/75" : "border-black/55"}`}
      style={{ width: SIZE, height: SIZE }}
    />
  );
}
