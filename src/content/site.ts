/** Facts about the agency that are not copy. Fill these in as they are decided. */
export const site = {
  /** Public address, for canonical links and the sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://faynan.agency",
  /** Shown in the footer and on the contact page, and where contact requests are sent. */
  email: "marketing@faynan.agency",
  /** Full URLs of the agency's own profiles, e.g. { label: "LinkedIn", href: "https://…" }. */
  social: [] as { label: string; href: string }[],
};
