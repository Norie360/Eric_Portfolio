import Image from "next/image";
import Link from "next/link";

import { BackToTopButton } from "@/components/back-to-top-button";

const link = "text-sm text-neutral-400 transition-colors hover:text-white";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-cursor-theme="dark"
      className="border-t border-white/10 bg-black text-white"
      role="contentinfo"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-12 md:px-8 md:py-14 xl:px-12 2xl:max-w-[90rem] 2xl:px-16 min-[1800px]:max-w-[100rem] min-[1800px]:px-20">
        <BackToTopButton />

        <div className="mt-12 flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-16">
          <div className="max-w-md shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-3 transition-opacity hover:opacity-80"
            >
              <Image
                src="/eric-harris-logo.png"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 object-contain invert"
              />
              <span className="font-display text-base font-bold uppercase tracking-tight">
                Eric Harris
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              Design, strategy, and creative direction—focused work for teams who
              care how things look and how they convert.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-14 gap-y-10 sm:gap-x-20">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                Navigate
              </p>
              <ul className="space-y-3">
                <li>
                  <a className={link} href="#experience">
                    Experience
                  </a>
                </li>
                <li>
                  <a className={link} href="#contact">
                    Contact
                  </a>
                </li>
                <li>
                  <a className={link} href="/">
                    Home
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                Social
              </p>
              <ul className="space-y-3">
                <li>
                  <a
                    className={link}
                    href="https://podcasts.apple.com/us/podcast/thinkology-101/id1583302995"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Podcast
                  </a>
                </li>
                <li>
                  <a
                    className={link}
                    href="https://www.facebook.com/profile.php?id=100071659152340"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    className={link}
                    href="https://www.instagram.com/eharris04/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                Legal
              </p>
              <ul className="space-y-3">
                <li>
                  <a className={link} href="#">
                    Privacy
                  </a>
                </li>
                <li>
                  <a className={link} href="#">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-neutral-500">
            © {year} Eric Harris. All rights reserved.
          </p>
          <p className="text-xs text-neutral-600">
            Based in the United States · Available worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
