# Site plan

Source: the Faynan company profile (English, portrait, December 2026) and the logo. The profile supplies the facts; the site is written for a buyer, not as a copy of the profile.

## Goal

A founder or executive of a proven Saudi B2B company recognises their problem, sees that Faynan has solved it before, and asks for an introductory call.

## Site map

Every page exists in English (`/en`) and Arabic (`/ar`).

| Page | Address | The buyer's question |
| --- | --- | --- |
| Home | `/` | Is this for me, and does it work? |
| Services | `/services` | What do you do? |
| Brand & Positioning | `/services/brand` | Why do buyers compare us on price? |
| Commercial Infrastructure | `/services/infrastructure` | Why don't visitors become customers? |
| Demand & Standing | `/services/demand` | How do we stay in the market's mind? |
| Sales & Investor Readiness | `/services/sales` | Why do deals need the founder? |
| Ways to work | `/ways-to-work` | How does it run, what does it include, how do we start? |
| Method | `/method` | How do you think? |
| Fleetoo case | `/work/fleetoo` | Can you prove it? |
| About | `/about` | Who are you, and are we a fit? |
| Engine check | `/engine-check` | Where are we leaking? Nine questions, a result, and a way into the contact form |
| Contact | `/contact` | How do I start, and what happens next? |
| Privacy | `/privacy` | What do you do with my details? |

The home page follows the same order: the promise with proof beside it, the problems in the buyer's own words, why order matters, the four services, Fleetoo, the alternatives, how it starts, the invitation.

## Design

- One idea runs through the site: one flower is a campaign, a valley takes a system. The home page opens on a single tulip and every page closes on a valley of them.
- Calm films behind the opening, the case study, the method and the closing. Everything between is quiet, solid ground, so the words do the work.
- One phrase per headline is set in the serif. Arabic mixes two weights of Alexandria instead.
- Each service has its own colour from the brand palette and a drawing of what it leaves behind.
- The engine drawing on the home page lets the visitor compare "campaigns first" with "foundation first"; the dots that become customers build the logo's tulip.
- Arabic mirrors the whole layout, films included.

## Motion

- **Films** (`src/components/Film.tsx`): made with Higgsfield, eight seconds each, looping without a cut. The still shows first and the film fades in when it is ready. Films load only near the screen and stop when off it, small screens get the smaller file, and one pause button stops them all.
- **Sections** (`src/app/motion.css`, run by `src/components/Motion.tsx`): the first headline comes into focus, sections rise once, figures count up.
- **Between pages**: a cross-fade with React's `<ViewTransition>`.
- **Care**: with reduced motion on, films stay still and nothing moves. Without JavaScript the pages are complete.

## Hosting

Cloudflare Workers through OpenNext, chosen by Monzir. All pages are built ahead of time and served from Cloudflare's network; no database or paid storage is needed. Language redirects live in `next.config.ts` instead of `proxy.ts`, because OpenNext's support for `proxy.ts` is still experimental. Steps are in the README.

## Open points

1. **Contact form delivery.** Needs a Resend key and the domain verified there. Until then the form offers to open the same message as an email.
2. **Arabic copy.** The profile is in English only, so the Arabic was written for this site and needs review, including the Arabic wording of Ahmed Adlan's quote.
3. **New wording to confirm.** The buyer problems, the comparison with other options, the questions and answers, "a good fit if" and the engine check were written for the site from what the profile says.
4. **Privacy page.** Describes what the site does today; have it checked against Saudi data protection law (PDPL).
5. **Slogan.** The profile has two English versions. The site uses page 1, "We build compounding effect, not noise that fades".
6. **Serif font.** The profile uses Loretta Display, which needs a web licence. Playfair stands in for it.
