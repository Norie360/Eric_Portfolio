"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

type Props = { children: ReactNode };

export function SmoothScroll({ children }: Props) {
  return (
    <ReactLenis
      root
      options={{
        /* Slightly higher lerp helps scroll-linked effects finish without long tails. */
        lerp: 0.12,
        smoothWheel: true,
        /* In-app #hash links (e.g. header → #experience) scroll the Lenis scroller. */
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
