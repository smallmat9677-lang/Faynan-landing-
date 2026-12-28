/** Facts about the agency that are not copy. Fill these in as they are decided. */
export const site = {
  /** Public address, for canonical links and the sitemap. Set NEXT_PUBLIC_SITE_URL once the domain is live. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  /** Shown in the footer and on the contact page, and where contact requests are sent. */
  email: "marketing@faynan.agency",
  /** Full URLs of the agency's own profiles, e.g. { label: "LinkedIn", href: "https://…" }. */
  social: [] as { label: string; href: string }[],
};
