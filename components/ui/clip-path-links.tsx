"use client";

import { useAnimate } from "framer-motion";
import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa";
import { SiApplepodcasts, SiFacebook, SiInstagram } from "react-icons/si";
import type { MouseEvent } from "react";

type SocialIcon = IconType;

const NO_CLIP = "polygon(0 0, 100% 0, 100% 100%, 0% 100%)";
const BOTTOM_RIGHT_CLIP = "polygon(0 0, 100% 0, 0 0, 0% 100%)";
const TOP_RIGHT_CLIP = "polygon(0 0, 0 100%, 100% 100%, 0% 100%)";
const BOTTOM_LEFT_CLIP = "polygon(100% 100%, 100% 0, 100% 100%, 0 100%)";
const TOP_LEFT_CLIP = "polygon(0 0, 100% 0, 100% 100%, 100% 0)";

const ENTRANCE_KEYFRAMES = {
  left: [BOTTOM_RIGHT_CLIP, NO_CLIP],
  bottom: [BOTTOM_RIGHT_CLIP, NO_CLIP],
  top: [BOTTOM_RIGHT_CLIP, NO_CLIP],
  right: [TOP_LEFT_CLIP, NO_CLIP],
} as const;

const EXIT_KEYFRAMES = {
  left: [NO_CLIP, TOP_RIGHT_CLIP],
  bottom: [NO_CLIP, TOP_RIGHT_CLIP],
  top: [NO_CLIP, TOP_RIGHT_CLIP],
  right: [NO_CLIP, BOTTOM_LEFT_CLIP],
} as const;

type Side = keyof typeof ENTRANCE_KEYFRAMES;

function getNearestSide(clientX: number, clientY: number, box: DOMRect): Side {
  const proximityToLeft = {
    proximity: Math.abs(box.left - clientX),
    side: "left" as const,
  };
  const proximityToRight = {
    proximity: Math.abs(box.right - clientX),
    side: "right" as const,
  };
  const proximityToTop = {
    proximity: Math.abs(box.top - clientY),
    side: "top" as const,
  };
  const proximityToBottom = {
    proximity: Math.abs(box.bottom - clientY),
    side: "bottom" as const,
  };

  const sorted = [
    proximityToLeft,
    proximityToRight,
    proximityToTop,
    proximityToBottom,
  ].sort((a, b) => a.proximity - b.proximity);

  return sorted[0].side;
}

type LinkBoxProps = {
  Icon: SocialIcon;
  href: string;
  label: string;
};

function LinkBox({ Icon, href, label }: LinkBoxProps) {
  const [scope, animate] = useAnimate();

  const handleMouseEnter = (e: MouseEvent<HTMLAnchorElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const side = getNearestSide(e.clientX, e.clientY, box);
    if (scope.current) {
      animate(scope.current, {
        clipPath: ENTRANCE_KEYFRAMES[side],
      });
    }
  };

  const handleMouseLeave = (e: MouseEvent<HTMLAnchorElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const side = getNearestSide(e.clientX, e.clientY, box);
    if (scope.current) {
      animate(scope.current, {
        clipPath: EXIT_KEYFRAMES[side],
      });
    }
  };

  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      aria-label={label}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative grid h-24 w-full place-content-center bg-white text-neutral-950 sm:h-32 md:h-40"
    >
      <Icon className="text-2xl sm:text-3xl md:text-4xl" />

      <div
        ref={scope}
        style={{ clipPath: BOTTOM_RIGHT_CLIP }}
        className="absolute inset-0 grid place-content-center bg-neutral-950 text-white transition-colors duration-300"
      >
        <Icon className="text-2xl sm:text-3xl md:text-4xl" />
      </div>
    </a>
  );
}

const SOCIALS: ReadonlyArray<{ label: string; href: string; Icon: SocialIcon }> =
  [
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=100071659152340",
      Icon: SiFacebook,
    },
    {
      label: "Thinkology 101 podcast",
      href: "https://podcasts.apple.com/us/podcast/thinkology-101/id1583302995",
      Icon: SiApplepodcasts,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/eharris04/",
      Icon: SiInstagram,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/eharris04/",
      Icon: FaLinkedinIn,
    },
  ] as const;

/**
 * Full-width social grid with clip-path hover reveals. Sits directly above
 * the site footer.
 */
export function ClipPathLinks() {
  return (
    <div className="w-full border-y border-neutral-200 bg-white">
      <div className="grid grid-cols-2 divide-x divide-y divide-neutral-200 sm:grid-cols-4 sm:divide-y-0">
        {SOCIALS.map(({ label, href, Icon }) => (
          <LinkBox key={label} label={label} href={href} Icon={Icon} />
        ))}
      </div>
    </div>
  );
}
