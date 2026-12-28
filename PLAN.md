# Site plan

Source: the Faynan company profile (English, portrait, December 2026) and the logo. The profile supplies the facts; the site is written for a buyer, not as a copy of the profile.

## Goal

A founder or executive of a proven Saudi B2B company recognises their problem, sees that Faynan has solved it before, and asks for an introductory call.

## Site map

Every page exists in English (`/en`) and Arabic (`/ar`).

| Page                       | Address                    | The buyer's question                                                            |
| -------------------------- | -------------------------- | ------------------------------------------------------------------------------- |
| Home                       | `/`                        | Is this for me, and does it work?                                               |
| Services                   | `/services`                | What do you do?                                                                 |
| Brand & Positioning        | `/services/brand`          | Why do buyers compare us on price?                                              |
| Commercial Infrastructure  | `/services/infrastructure` | Why don't visitors become customers?                                            |
| Demand & Standing          | `/services/demand`         | How do we stay in the market's mind?                                            |
| Sales & Investor Readiness | `/services/sales`          | Why do deals need the founder?                                                  |
| Ways to work               | `/ways-to-work`            | How does it run, what does it include, how do we start?                         |
| Method                     | `/method`                  | How do you think?                                                               |
| Fleetoo case               | `/work/fleetoo`            | Can you prove it?                                                               |
| About                      | `/about`                   | Who are you, and are we a fit?                                                  |
| Engine check               | `/engine-check`            | Where are we leaking? Nine questions, a result, and a way into the contact form |
| Contact                    | `/contact`                 | How do I start, and what happens next?                                          |
| Privacy                    | `/privacy`                 | What do you do with my details?                                                 |

The home page follows the same order: the promise with proof beside it, the problems in the buyer's own words, why order matters, the four services, Fleetoo, the alternatives, how it starts, the invitation.

## Design

- One idea runs through the site: one flower is a campaign, a valley takes a system. The home page opens on a single tulip and every page closes on a field of them.
- The pictures follow the company profile: flowers out of focus until they melt into airbrushed colour, pastel skies, dunes lit in several colours, fine film grain. They should feel like a dream, never like a photograph.
- Every page has its own colour world: cobalt for Brand, periwinkle for Infrastructure, lilac for Demand, poppy orange for Sales, sunset dunes for the method, spring green for Ways to work, plum for About.
- Dots carry the argument. Each service, the method, ways to work and the usual options have a drawing made of dots that changes when the visitor picks an option. They illustrate the idea and are not client data.
- Sections meet through halftone dots or pixels, as in the profile.
- One phrase per headline is set in the serif, in the colour of its section. The words that carry a sentence take a deeper shade of the same colour (`--tint` and `--key` in `globals.css`).
- One spacing unit, `--section`, sets the space above and below every section.
- The serif is for Latin only. Arabic mixes two weights of Alexandria instead.
- Each service has its own colour from the brand palette and a drawing of what it leaves behind.
- The engine drawing on the home page lets the visitor compare "campaigns first" with "foundation first"; the dots that become customers build the logo's tulip.
- Arabic mirrors the whole layout, films included.

## Motion

- **Films** (`src/components/Film.tsx`, listed in `src/lib/films.ts`): ten, made with Higgsfield, softened afterwards, looping without a cut. The still shows first and the film fades in when it is ready. Films load only near the screen and stop when off it, and one pause button stops them all.
- **Dot drawings** (`src/components/DotScene.tsx`, shapes in `src/lib/scenes.ts`): each moves to the next state by itself until the visitor chooses, runs only while on screen, and has a pause button.
- **Sections** (`src/app/motion.css`, run by `src/components/Motion.tsx`): the first headline comes into focus, sections rise once, figures count up.
- **Between pages** (`src/components/Passage.tsx`): dots gather into the flower of the logo, in the colours of the page that is coming, and drift apart when it is there. It takes about a second and a half; on a slow connection the flower waits. The back button and visitors who prefer less motion skip it.
- **Client logos**: wiped in one after the other, in reading direction.
- **Care**: with reduced motion on, films stay still and drawings show their finished picture. Without JavaScript the pages are complete.

## Hosting

Cloudflare Workers through OpenNext, chosen by Monzir. All pages are built ahead of time and served from Cloudflare's network; no database or paid storage is needed. Language redirects live in `next.config.ts` instead of `proxy.ts`, because OpenNext's support for `proxy.ts` is still experimental. Steps are in the README.

## Open points

1. **Contact form delivery.** Needs a Resend key and the domain verified there. Until then the form offers to open the same message as an email.
2. **Arabic copy.** The profile is in English only, so the Arabic was written for this site and needs review, including the Arabic wording of Ahmed Adlan's quote.
3. **New wording to confirm.** The buyer problems, the comparison with other options, the questions and answers, "a good fit if" and the engine check were written for the site from what the profile says.
4. **Privacy page.** Describes what the site does today; have it checked against Saudi data protection law (PDPL).
5. **Slogan.** The profile has two English versions. The site uses page 1, "We build compounding effect, not noise that fades".
6. **Serif font.** The profile uses Loretta Display, which needs a web licence. Playfair stands in for it.
