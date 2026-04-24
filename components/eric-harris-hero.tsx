import { EricMarqueeScroll } from "@/components/eric-marquee-scroll";
import { EBOOK_SIGNUP_HREF } from "@/lib/site-links";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100071659152340",
    Icon: FacebookIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/eharris04/",
    Icon: InstagramIcon,
  },
] as const;

const ebookLinkIsHttp = EBOOK_SIGNUP_HREF.startsWith("http");

export function EricHarrisHero() {
  return (
    <section className="relative h-[100svh] max-h-[100svh] w-full overflow-hidden bg-[#E5E5E5] text-black max-md:ml-[calc(50%-50vw)] max-md:mr-[calc(50%-50vw)] max-md:w-screen max-md:max-w-none">
      <div className="pointer-events-none absolute inset-0 z-0 flex items-end justify-center max-md:justify-stretch">
        <div className="relative flex w-full min-w-0 overflow-hidden bg-[#E5E5E5] max-md:h-[min(88svh,calc(100vw*16/9))] max-md:min-h-0 md:h-full md:flex-col md:items-center md:bg-transparent md:justify-end">
          <img
            src="/eric-harris-portrait.png"
            alt="Eric Harris, portrait"
            width={1015}
            height={768}
            decoding="async"
            fetchPriority="high"
            draggable={false}
            className="h-full w-full select-none max-md:absolute max-md:inset-0 max-md:h-full max-md:min-h-full max-md:w-full max-md:object-cover max-md:object-[78%_26%] md:relative md:origin-bottom md:scale-100 md:object-center md:h-auto md:max-h-[min(80svh,88dvh)] md:w-auto md:max-w-[min(100vw,72rem)] md:object-contain md:object-bottom lg:max-h-[min(82svh,88dvh)] lg:max-w-[min(100vw,80rem)] xl:max-h-[min(84svh,90dvh)] xl:max-w-[min(100vw,90rem)] 2xl:max-h-[min(86svh,92dvh)] 2xl:max-w-[min(100vw,100rem)] min-[1800px]:max-w-[min(100vw,112rem)]"
          />
        </div>
      </div>
      <EricMarqueeScroll />

      <h1 className="sr-only font-display">Eric Harris</h1>

      <a
        href={EBOOK_SIGNUP_HREF}
        {...(ebookLinkIsHttp
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className="pointer-events-auto absolute left-4 top-24 z-40 inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-center text-xs font-semibold text-white shadow-sm transition hover:bg-neutral-800 sm:left-auto sm:right-8 sm:top-28 sm:px-6 sm:py-3 sm:text-sm md:right-10 md:top-32 lg:right-12"
      >
        Get the Free E-book
      </a>

      <div className="absolute bottom-3 left-4 z-40 flex flex-col gap-3 text-sm font-medium sm:bottom-4 sm:left-8 sm:gap-3.5 sm:text-base md:left-10 md:bottom-5 md:gap-4 md:text-lg lg:left-12">
        {SOCIAL_LINKS.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            rel="noopener noreferrer"
            target="_blank"
            className="pointer-events-auto flex items-center gap-3 transition-opacity hover:opacity-60 sm:gap-3.5 md:gap-4"
          >
            <Icon className="size-5 shrink-0 opacity-80 sm:size-6 md:size-7" />
            <span>{label}</span>
          </a>
        ))}
      </div>

      <p className="eric-marquee pointer-events-none absolute bottom-3 right-4 z-40 max-w-[18rem] text-right font-display text-base font-semibold leading-snug tracking-tight text-white sm:bottom-4 sm:right-8 sm:max-w-[22rem] sm:text-lg md:right-10 md:bottom-5 md:max-w-[26rem] md:text-xl lg:right-12 lg:text-2xl">
        // Founder & Strategist
      </p>
    </section>
  );
}
