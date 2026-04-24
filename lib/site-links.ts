/** Optional dedicated landing page or form. When unset, uses mailto as a soft default. */
export const EBOOK_SIGNUP_HREF =
  process.env.NEXT_PUBLIC_EBOOK_URL?.trim() ||
  `mailto:eric@canarymedtech.com?subject=${encodeURIComponent("Free e-book")}`;
