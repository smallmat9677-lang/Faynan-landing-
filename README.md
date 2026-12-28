# Faynan website

The website of Faynan (فينان), a B2B marketing agency in Riyadh. Next.js 16, TypeScript, plain CSS, English and Arabic.

## Run it

Needs [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The address without a language goes to `/en` or `/ar`, following the browser.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site that updates as you edit |
| `npm run build` then `npm start` | The production site, locally |
| `npm run lint`, `npm run typecheck` | Code checks |

## Change things

| To change | Edit |
| --- | --- |
| English copy | `src/content/en.ts` |
| Arabic copy | `src/content/ar.ts` |
| Contact email, social links | `src/content/site.ts` |
| Colours, type, layout | `src/app/globals.css` |
| Animations and page changes | `src/app/motion.css` |
| How far the hero flower, sand and dots move | `src/components/living/lives.ts` |
| Fonts | `src/app/fonts.css` |
| Client logos | `src/assets/clients`, listed in `src/app/[lang]/page.tsx` |

In a headline, words inside `{braces}` are set in the serif (in Arabic, in the lighter weight).

## Settings before launch

Copy `.env.example` to `.env.local`, or add the same names in the hosting provider.

- `NEXT_PUBLIC_SITE_URL`: the live address, for canonical links and the sitemap.
- `RESEND_API_KEY` and `CONTACT_FROM`: deliver the contact form to the address in `src/content/site.ts` through [Resend](https://resend.com). Until both are set, the form tells visitors that it was not sent and gives them the email address.

See [PLAN.md](PLAN.md) for the page plan and open points.
