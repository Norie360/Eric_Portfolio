"use client";

import { cn } from "@/lib/utils";
import gsap from "gsap";
import { Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaBuildingColumns } from "react-icons/fa6";

const UNSPLASH = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const experiences = [
  {
    id: "microsoft",
    color: "#0078D4",
    image: UNSPLASH("1633265486064-086b219458ec"),
    images: [
      {
        src: UNSPLASH("1633265486064-086b219458ec", 1200),
        alt: "Microsoft Surface device on a clean white surface",
      },
      {
        src: UNSPLASH("1518770660439-4636190af475", 800),
        alt: "Close-up of a circuit board representing modern compute",
      },
      {
        src: UNSPLASH("1517048676732-d65bc937f952", 800),
        alt: "Developer working in a code editor",
      },
    ],
    rowTitle: "Microsoft",
    rowMeta: "Senior Product Manager · 2020 — 2025",
    modalTitle: "Senior Product Manager",
    metaLine: "Senior Product Manager · 2020 — 2025",
    body: [
      "Owned product outcomes end to end: discovery, prioritization, delivery with engineering, and measurement after launch.",
      "Helped shape early Co-Pilot AI strategy and partnered across design, research, marketing, and support so releases landed clearly for customers and internal teams.",
    ],
    bullets: [
      "Drove roadmap and OKRs for major product areas",
      "Ran experiments and readout cycles to validate bets",
      "Aligned exec stakeholders on tradeoffs and sequencing",
    ],
  },
  {
    id: "army",
    color: "#4B5320",
    image: UNSPLASH("1589829545856-d10d557cf95f"),
    images: [
      {
        src: UNSPLASH("1589829545856-d10d557cf95f", 1200),
        alt: "U.S. service member in uniform",
      },
      {
        src: UNSPLASH("1573164574572-cb89e39749b4", 800),
        alt: "Server room representing critical infrastructure",
      },
      {
        src: UNSPLASH("1547618070-bad0fdd47e0f", 800),
        alt: "Military aircraft on the tarmac",
      },
    ],
    rowTitle: "U.S. Army",
    rowMeta: "Senior Infrastructure Architect · 2014 — 2015",
    modalTitle: "Senior Infrastructure Architect",
    metaLine: "Senior Infrastructure Architect · 2014 — 2015",
    body: [
      "Delivered infrastructure and integration work in a highly regulated setting: clear specs, change control, and uptime expectations.",
      "Bridged legacy systems with modern cloud patterns while keeping security and compliance at the center.",
    ],
    bullets: [
      "Designed and documented architecture for critical workloads",
      "Coordinated with vendors and internal teams on cutovers",
      "Supported digital transformation initiatives with pragmatic delivery",
    ],
  },
  {
    id: "sharepoint-consulting",
    color: "#038387",
    logo: "sharepoint" as const,
    rowTitle: "Consulting",
    rowMeta: "SharePoint Architect & Consultant · 2012 — 2015",
    modalTitle: "SharePoint Architect & Consultant",
    metaLine: "SharePoint Architect & Consultant · 2012 — 2015",
    body: [
      "Operated within a dual-role, blending client-facing consulting with high-level enterprise architecture for federal and Fortune 500 clients. Strategically led digital modernization and secure cloud migrations for highly regulated environments to drive long-term operational agility.",
    ],
    bullets: [
      "Managed a $320M client portfolio spanning government, healthcare, aerospace, and consumer verticals",
      "Spearheaded cloud and on-premises SharePoint migrations across DevOps, CRM, and ERP systems",
      "Led a team of 20 engineers to design and implement end-to-end infrastructure modernization plans",
      "Launched an MSP program for public-sector clients, generating $2.8M+ in new recurring revenue",
      "Advised executives on compliance strategies for HIPAA, FedRAMP, and ITAR standards",
    ],
  },
  {
    id: "financial-services",
    color: "#1e3a5f",
    logo: "finance" as const,
    rowTitle: "Financial services",
    rowMeta: "Assistant Vice President · 2005 — 2007",
    modalTitle: "Assistant Vice President",
    metaLine: "Assistant Vice President · 2005 — 2007",
    body: [
      "Served as the technical lead on a DFSS Green Belt project for core systems applications targeting annuity accounts. Managed a cross-functional team of 35 in-house and offshore delivery leads to accelerate the time-to-market of new consumer services.",
    ],
    bullets: [
      "Performed systems specification analysis on a $20M application software rollout",
      "Identified and resolved a critical batch file issue, saving an estimated $3M in development costs",
      "Facilitated a KPMG internal audit and partnered with engineering to execute required changes",
      "Optimized data load processing times, drastically reducing schedules from 40 hours to 3 hours",
    ],
  },
] as const;

type ExperienceItem = (typeof experiences)[number];
type ExperienceLogoId = Extract<
  ExperienceItem,
  { logo: "sharepoint" | "finance" }
>["logo"];

function isLogoExperience(
  item: ExperienceItem,
): item is Extract<ExperienceItem, { logo: "sharepoint" | "finance" }> {
  return (
    "logo" in item &&
    (item.logo === "sharepoint" || item.logo === "finance")
  );
}

function ExperienceLogoMark({
  id,
  className,
}: {
  id: ExperienceLogoId;
  className?: string;
}) {
  const common = cn(
    "h-[clamp(4.5rem,12vw,7rem)] w-[clamp(4.5rem,12vw,7rem)] text-white",
    className,
  );
  switch (id) {
    case "sharepoint":
      return (
        <Layers aria-hidden className={common} strokeWidth={1.25} />
      );
    case "finance":
      return <FaBuildingColumns aria-hidden className={common} />;
    default:
      return null;
  }
}

type ModalState = { active: boolean; index: number };

const scaleAnimation = {
  closed: {
    scale: 0,
    transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] as const },
    x: "-50%",
    y: "-50%",
  },
  enter: {
    scale: 1,
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const },
    x: "-50%",
    y: "-50%",
  },
  initial: { scale: 0, x: "-50%", y: "-50%" },
};

export function ServicesWithAnimatedHoverModal() {
  const [modal, setModal] = useState<ModalState>({ active: false, index: 0 });
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [detailIndex, setDetailIndex] = useState<number | null>(null);
  const [showHoverChrome, setShowHoverChrome] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setShowHoverChrome(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!showHoverChrome) return;
    const onMove = (e: MouseEvent) => {
      setPointer({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [showHoverChrome]);

  useEffect(() => {
    if (detailIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detailIndex]);

  const handleRowEnter = useCallback(
    (index: number, e: React.MouseEvent) => {
      if (!showHoverChrome) return;
      setPointer({ x: e.clientX, y: e.clientY });
      setModal({ active: true, index });
    },
    [showHoverChrome],
  );

  const handleRowLeave = useCallback(() => {
    setModal((m) => ({ ...m, active: false }));
  }, []);

  const openDetail = useCallback((index: number) => {
    setModal((m) => ({ ...m, active: false }));
    setDetailIndex(index);
  }, []);

  return (
    <div
      id="experience"
      className={cn("overflow-x-clip bg-[#f9f9f9] py-12 text-black md:py-16")}
    >
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8 xl:px-12 2xl:max-w-[90rem] 2xl:px-16 min-[1800px]:max-w-[100rem] min-[1800px]:px-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl 2xl:leading-[0.95]">
            Experience.
          </h1>
          <p className="max-w-xl font-medium text-neutral-500 xl:max-w-2xl xl:text-lg 2xl:max-w-3xl 2xl:text-xl">
            Before he became a founder, Eric was building systems for the U.S.
            Army, Microsoft, and regulated enterprise clients. His work touched over
            $20 billion in revenue and helped shape early Co-Pilot AI strategy.
          </p>
        </div>
        <div className="relative mt-8 flex items-center justify-center md:mt-10">
          <div className="flex w-full max-w-4xl flex-col items-center justify-center lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl">
            {experiences.map((exp, index) => (
              <ProjectRow
                index={index}
                key={exp.id}
                meta={exp.rowMeta}
                onEnter={handleRowEnter}
                onLeave={handleRowLeave}
                onOpenDetail={() => openDetail(index)}
                title={exp.rowTitle}
              />
            ))}
          </div>
          {showHoverChrome && detailIndex === null ? (
            <HoverChrome
              modal={modal}
              pointer={pointer}
              experiences={experiences}
            />
          ) : null}
        </div>
      </div>

      <ExperienceDetailModal
        index={detailIndex}
        items={experiences}
        onClose={() => setDetailIndex(null)}
      />
    </div>
  );
}

type ProjectRowProps = {
  index: number;
  title: string;
  meta: string;
  onEnter: (index: number, e: React.MouseEvent) => void;
  onLeave: () => void;
  onOpenDetail: () => void;
};

function ProjectRow({
  index,
  title,
  meta,
  onEnter,
  onLeave,
  onOpenDetail,
}: ProjectRowProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      className="group flex w-full cursor-pointer flex-col gap-2 border-t border-[rgb(201,201,201)] px-4 py-5 transition-all duration-200 last:border-b hover:opacity-80 sm:flex-row sm:items-end sm:justify-between sm:gap-8 md:px-12 md:py-7 xl:px-16 xl:py-8 2xl:px-20 2xl:py-9"
      onClick={() => onOpenDetail()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenDetail();
        }
      }}
      onMouseEnter={(e) => onEnter(index, e)}
      onMouseLeave={onLeave}
    >
      <h2 className="m-0 text-3xl font-normal transition-all duration-300 group-hover:translate-x-2.5 md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
        {title}
      </h2>
      <p className="max-w-md text-left text-sm font-light leading-snug text-neutral-600 transition-all duration-300 group-hover:translate-x-2.5 sm:text-right sm:text-base lg:max-w-lg lg:text-base xl:max-w-xl xl:text-lg 2xl:max-w-2xl">
        {meta}
      </p>
    </div>
  );
}

type HoverChromeProps = {
  modal: ModalState;
  pointer: { x: number; y: number };
  experiences: typeof experiences;
};

function HoverChrome({ modal, pointer, experiences }: HoverChromeProps) {
  const { active, index } = modal;
  const modalContainer = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cursorLabel = useRef<HTMLDivElement>(null);

  const movers = useRef<{
    xMoveContainer: (v: number) => void;
    yMoveContainer: (v: number) => void;
    xMoveCursor: (v: number) => void;
    yMoveCursor: (v: number) => void;
    xMoveCursorLabel: (v: number) => void;
    yMoveCursorLabel: (v: number) => void;
  } | null>(null);

  useLayoutEffect(() => {
    let cancelled = false;
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (cancelled) return;
        const box = modalContainer.current;
        const cur = cursor.current;
        const label = cursorLabel.current;
        if (!box || !cur || !label) return;

        movers.current = {
          xMoveContainer: gsap.quickTo(box, "left", {
            duration: 0.8,
            ease: "power3",
          }),
          yMoveContainer: gsap.quickTo(box, "top", {
            duration: 0.8,
            ease: "power3",
          }),
          xMoveCursor: gsap.quickTo(cur, "left", {
            duration: 0.5,
            ease: "power3",
          }),
          yMoveCursor: gsap.quickTo(cur, "top", {
            duration: 0.5,
            ease: "power3",
          }),
          xMoveCursorLabel: gsap.quickTo(label, "left", {
            duration: 0.45,
            ease: "power3",
          }),
          yMoveCursorLabel: gsap.quickTo(label, "top", {
            duration: 0.45,
            ease: "power3",
          }),
        };
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
      movers.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const m = movers.current;
    if (!m) return;
    m.xMoveContainer(pointer.x);
    m.yMoveContainer(pointer.y);
    m.xMoveCursor(pointer.x);
    m.yMoveCursor(pointer.y);
    m.xMoveCursorLabel(pointer.x);
    m.yMoveCursorLabel(pointer.y);
  }, [pointer, active]);

  return (
    <>
      <motion.div
        ref={modalContainer}
        animate={active ? "enter" : "closed"}
        className="pointer-events-none fixed left-0 top-0 z-[5] flex h-[22rem] w-[25rem] items-center justify-center overflow-hidden bg-white xl:h-[26rem] xl:w-[28rem] 2xl:h-[30rem] 2xl:w-[32rem]"
        initial="initial"
        variants={scaleAnimation}
      >
        <div
          className="absolute h-full w-full transition-[top] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ top: `${index * -100}%` }}
        >
          {experiences.map((project) => (
            <div
              className="flex h-full w-full items-center justify-center"
              key={project.id}
              style={{ backgroundColor: project.color }}
            >
              {"image" in project ? (
                <Image
                  alt=""
                  className="h-auto max-h-[70%] w-auto max-w-[85%] object-contain opacity-90"
                  height={400}
                  src={project.image}
                  width={600}
                />
              ) : isLogoExperience(project) ? (
                <ExperienceLogoMark id={project.logo} />
              ) : null}
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        ref={cursor}
        animate={active ? "enter" : "closed"}
        className="pointer-events-none fixed left-0 top-0 z-[6] flex h-20 w-20 items-center justify-center rounded-full bg-[#455CE9] text-sm font-light text-white"
        initial="initial"
        variants={scaleAnimation}
      />
      <motion.div
        ref={cursorLabel}
        animate={active ? "enter" : "closed"}
        className="pointer-events-none fixed left-0 top-0 z-[6] flex h-20 w-20 items-center justify-center rounded-full bg-transparent text-sm font-light text-white"
        initial="initial"
        variants={scaleAnimation}
      >
        View
      </motion.div>
    </>
  );
}

type DetailModalProps = {
  index: number | null;
  items: typeof experiences;
  onClose: () => void;
};

function ExperienceDetailModal({ index, items, onClose }: DetailModalProps) {
  const open = index !== null;
  const item = open ? items[index] : null;

  return (
    <AnimatePresence>
      {open && item ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <button
            aria-label="Close experience details"
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={onClose}
            type="button"
          />
          <motion.div
            aria-labelledby="experience-detail-title"
            aria-modal="true"
            className="relative z-[1] flex max-h-[min(92vh,900px)] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl xl:max-w-3xl 2xl:max-w-4xl"
            exit={{ y: 24, opacity: 0.9 }}
            initial={{ y: 28, opacity: 0.96 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-6 pb-4 pt-5 sm:px-8 sm:pt-6">
              <div className="flex min-w-0 flex-1 gap-4">
                <div
                  className={cn(
                    "relative mt-1 flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl sm:h-16 sm:w-16",
                    isLogoExperience(item) ? "" : "ring-1 ring-black/10",
                  )}
                  style={{ backgroundColor: item.color }}
                >
                  {"image" in item ? (
                    <Image
                      alt=""
                      className="object-cover"
                      fill
                      sizes="64px"
                      src={item.image}
                    />
                  ) : isLogoExperience(item) ? (
                    <ExperienceLogoMark
                      className="!h-9 !w-9 text-white sm:!h-10 sm:!w-10"
                      id={item.logo}
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                    Experience
                  </p>
                  <h2
                    className="font-display mt-1 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl xl:text-4xl 2xl:text-5xl"
                    id="experience-detail-title"
                  >
                    {item.modalTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 xl:text-base 2xl:text-lg">
                    {item.metaLine}
                  </p>
                </div>
              </div>
              <button
                className="shrink-0 rounded-full border border-neutral-200 px-3 py-1.5 text-sm text-neutral-700 transition-colors hover:bg-neutral-100"
                onClick={onClose}
                type="button"
              >
                Close
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8 xl:px-10 xl:py-10 2xl:px-12 2xl:py-12">
              <div className="space-y-4 text-sm leading-relaxed text-neutral-700 sm:text-base xl:text-lg 2xl:text-xl">
                {item.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-neutral-700 sm:text-base xl:text-lg 2xl:text-xl">
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              {"images" in item &&
              item.images &&
              item.images.length > 0 ? (
                <div className="mt-8">
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-neutral-500">
                    Visuals
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
                    {item.images.map((img, i) => (
                      <div
                        key={img.src}
                        className={cn(
                          "relative overflow-hidden rounded-xl bg-neutral-100 ring-1 ring-black/5",
                          i === 0
                            ? "col-span-2 aspect-[16/9]"
                            : "aspect-[4/3]",
                        )}
                      >
                        <Image
                          alt={img.alt}
                          src={img.src}
                          fill
                          sizes={
                            i === 0
                              ? "(min-width: 768px) 640px, 100vw"
                              : "(min-width: 768px) 320px, 50vw"
                          }
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
