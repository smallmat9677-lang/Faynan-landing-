# Site plan

Source: the Faynan company profile (English, portrait, December 2026) and the logo.

## Goal

A founder or executive of a proven Saudi B2B company understands what Faynan builds, sees proof, and asks for an introductory call.

## Pages

Every page exists in English (`/en`) and Arabic (`/ar`).

| Page | Address | From the profile |
| --- | --- | --- |
| Home | `/` | Positioning, clients, slogan, four pillars, Build & Activate, method, Fleetoo results, why Faynan |
| What we do | `/services` | Eight Build projects, three Activate retainers |
| Method | `/method` | The Makānah Method™: Wujūd, I'tibār, Talab |
| Fleetoo case | `/work/fleetoo` | Situation, what was built, results, quote, why it worked |
| Contact | `/contact` | Call request form and the five starting stages |

## Design

- The profile's own artwork: dunes and flowers, one colour world per section.
- Sans and serif mixed inside headlines, as in the profile. Arabic mixes two weights of Alexandria instead.
- The slogan is acted out once, on the home page: scattered dots gather into the logo's tulip as you scroll, and the noise fades.
- Arabic mirrors the whole layout, artwork included, so the dunes still rise in the reading direction.

## Open points

1. **Slogan.** The profile has two English versions. The site uses page 1, "We build compounding effect, not noise that fades". Page 20 says "We build impact that grows, not noise that fades".
2. **Arabic copy.** The profile is in English only, so the Arabic was written for this site and needs review, including the Arabic wording of Ahmed Adlan's quote.
3. **Serif font.** The profile uses Loretta Display, which needs a web licence. Playfair stands in for it.
4. **Contact form delivery.** Needs a Resend key and the domain verified there.
5. **Domain and hosting.** Not set up yet.

## Motion

- **Living artwork** (`src/components/living`): a small WebGL layer bends the profile artwork itself, guided by masks in `src/assets/masks` (red sways, green is sand, blue flows). The hero flower sways, sand blows off the dunes and orange dots from the logo drift past. The same layer moves the Fleetoo flower, the method dunes, the retainer art and the closing flower. The still picture is always underneath.
- **Sections** (`src/app/motion.css`, run by `src/components/Motion.tsx`): each section has its own movement, such as headlines coming into focus word by word, "Activate" arriving with streaks, figures counting up and the Irtiqā' staircase opening step by step.
- **Between pages**: a cross-fade with React's `<ViewTransition>`.
- **Care**: a pause button in the hero stops all moving artwork, nothing moves when the visitor's device asks for reduced motion, artwork off screen is not drawn, and slow devices draw it at a lower resolution. Without JavaScript the pages are complete.

## Hosting

Cloudflare Workers through OpenNext, chosen by Monzir. All pages are built ahead of time and served from Cloudflare's network; no database or paid storage is needed. Language redirects live in `next.config.ts` instead of `proxy.ts`, because OpenNext's support for `proxy.ts` is still experimental. Steps are in the README.
