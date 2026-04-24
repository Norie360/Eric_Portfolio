"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useLenis } from "lenis/react";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

const HEADER_SCROLL_OFFSET = 72;

export function SiteHeader() {
  const lenis = useLenis();
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useLayoutEffect(() => {
    lastY.current = window.scrollY;
    setAtTop(window.scrollY < 8);
    setHidden(window.scrollY >= 8);

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 8) {
          setHidden(false);
          setAtTop(true);
        } else {
          setAtTop(false);
          if (y > lastY.current) setHidden(true);
          else if (y < lastY.current) setHidden(false);
        }
        lastY.current = y;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = useCallback(
    (hash: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const id = hash.replace(/^#/, "");
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) {
        lenis.scrollTo(el, { offset: -HEADER_SCROLL_OFFSET });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER_SCROLL_OFFSET;
        window.scrollTo({ top, behavior: "smooth" });
      }
      window.history.replaceState(null, "", `${window.location.pathname}${hash}`);
    },
    [lenis],
  );

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-[60] grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-1.5 transition-[transform,background-color,border-color,backdrop-filter] duration-300 ease-out sm:gap-3 sm:px-6 sm:py-2 md:px-8 lg:px-10",
        "text-[0.9375rem] font-medium tracking-wide sm:text-[1rem] md:text-[1.0625rem]",
        hidden && "-translate-y-full pointer-events-none",
        atTop && !hidden && "bg-transparent text-black",
        !atTop && !hidden && "border-b border-neutral-200/90 bg-white/90 text-neutral-800 backdrop-blur-md",
      )}
    >
      <nav className="flex items-center justify-self-start">
        <a
          className="transition-opacity hover:opacity-60"
          href="#experience"
          onClick={scrollToSection("#experience")}
        >
          Experience
        </a>
      </nav>
      <a
        href="/"
        className="justify-self-center transition-opacity hover:opacity-75"
        aria-label="Eric Harris home"
      >
        <Image
          src="/eric-harris-logo.png"
          alt=""
          width={32}
          height={32}
          className="h-7 w-7 object-contain sm:h-8 sm:w-8"
          priority
        />
      </a>
      <nav className="flex items-center justify-self-end">
        <a
          className="transition-opacity hover:opacity-60"
          href="#contact"
          onClick={scrollToSection("#contact")}
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
