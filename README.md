# Faynan website

The website of Faynan (فينان), a B2B marketing agency in Riyadh. Next.js 16, TypeScript, plain CSS, English and Arabic.

## Run it

Needs [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The address without a language goes to `/en` or `/ar`, following the browser.

| Command                             | What it does                                  |
| ----------------------------------- | --------------------------------------------- |
| `npm run dev`                       | Local site that updates as you edit           |
| `npm run build` then `npm start`    | The production site, locally                  |
| `npm run preview`                   | The site in Cloudflare's own runtime, locally |
| `npm run lint`, `npm run typecheck` | Code checks                                   |

## Change things

| To change                   | Edit                                                                                                          |
| --------------------------- | ------------------------------------------------------------------------------------------------------------- |
| English copy                | `src/content/en.ts`                                                                                           |
| Arabic copy                 | `src/content/ar.ts`                                                                                           |
| Contact email, social links | `src/content/site.ts`                                                                                         |
| Colours, type, layout       | `src/app/globals.css`                                                                                         |
| Animations and page changes | `src/app/motion.css`                                                                                          |
| Dot drawings                | `src/lib/scenes.ts` (shapes), `src/components/DotScene.tsx` (movement), words under `scenes` in `src/content` |
| Background films            | `public/films`, with a still of each in `src/assets/films` (see below)                                        |
| Fonts                       | `src/app/fonts.css`                                                                                           |
| Client logos                | `src/assets/clients`, listed in `src/components/Clients.tsx`                                                  |

Each film has two files, `name.webm` and `name.mp4` (720p, soft enough not to need more), without sound and cut so the last frame meets the first. Browsers keep films for a year, so give a changed film a new name.

Words inside `{braces}` take the section's colour. In a headline they are also set in the serif (in Arabic, in the lighter weight).

## Put it live on Cloudflare

The site runs on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare). `wrangler.jsonc` and `open-next.config.ts` hold the setup.

1. In Cloudflare, open **Workers & Pages**, select **Create application**, then **GitHub**, and pick this repository.
2. Use these settings, then select **Save and Deploy**:
   - Project name: `faynan-website` (it must match `wrangler.jsonc`)
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
3. Every push to `main` now updates the site. The workers.dev address is kept out of search engines.

To use faynan.agency, first add the domain to the same Cloudflare account and **check that all email records (MX, SPF, DKIM, DMARC) were copied** before changing the nameservers at Hostinger, or email will stop. Once the domain is active, add `faynan.agency` and `www.faynan.agency` under the Worker's **Settings, Domains & Routes**.

## Settings before launch

Copy `.env.example` to `.env.local`, or add the last two in Cloudflare under the Worker's **Settings, Variables and Secrets**.

- `NEXT_PUBLIC_SITE_URL`: only if the live address is not https://faynan.agency. It is read while building.
- `RESEND_API_KEY` and `CONTACT_FROM`: deliver the contact form to the address in `src/content/site.ts` through [Resend](https://resend.com). Until both are set, the form tells visitors that it was not sent and gives them the email address.

See [PLAN.md](PLAN.md) for the page plan and open points.
