# KD Delights website

A small, free-to-run website for KD Delights, a homemade dessert shop in New York City that currently sells only through Instagram. This is a solo school project (IEL partner project). The developer knows React, Redux, Rails and AWS well; Astro and Sanity are new to them.

The project write-up (assignment sections 1–12 and the build plan) lives in a Claude Doc:
https://claude.ai/artifact/LgrPU1rC3UZtD83VNS7kwN

## The partner (facts from Instagram, Dec 15, 2026)

- Instagram: https://www.instagram.com/kd.delights_ · about 50 followers, 1 post
- Bio: dessert shop, NYC based, accepts Cash and Zelle, "DM to order", "Made with love"
- The whole menu lives in three story highlights: Reviews, Candied Fruit, Cookies
- Cookies: S'mores, Cookie Monster, Oreo Red Velvet, Strawberry Crunch, M&M, Chocolate Cake, Cookies & Cream, Triple Chocolate
- Candied fruit: pick 2 of 9 flavors (Watermelon, Strawberry Kiwi, Green Apple, Tropical Punch, Pineapple, Peach, Cherry, Pomegranate, Lemonade); toppings +$2 (Pop Rocks, Jolly Ranchers, Nerds, lollipop, gummies)
- Reviews: a customer post praising the cookies; a school group thanking them for event desserts
- No other prices are public

**The owner is not reachable right now.** Build everything with mock data:
- `src/data/products.json` is the single source of mock content. Prices are placeholders flagged `priceIsPlaceholder: true`.
- `public/images/mock/*.svg` are illustrations, not photos (regenerate with `python3 tools/make_images.py public/images/mock`). Do not use photos from the owner's Instagram without their permission.
- Show placeholder prices with a clear "sample price" style, or a "DM for price" fallback, so nothing fake is mistaken for real.
- Don't quote reviews word for word on the site (`permissionToQuote: false`); paraphrase or show them as "What customers say" with no names.

## Goals (what the site must do)

1. Show every product with a photo, name, description and price (Services/Menu page).
2. About page with the business story.
3. Contact page: a form that emails the owner, plus Instagram link, Cash/Zelle note.
4. Owner can add or edit products later without code (Sanity).
5. Track visitors from Instagram and clicks (GA4 with UTM bio link).
6. Everything free to run. Only optional cost: a custom domain (about $10–12/year).

## Decisions already made (don't revisit without a reason)

| Piece | Choice | Why |
|---|---|---|
| Framework | Astro, with React for interactive bits (contact form) | Static, fast on phones; developer knows React |
| Styling | Tailwind CSS v4 via the Vite plugin (`npx astro add tailwind`) | Quick pink theming |
| Content | Mock JSON now; Sanity (free plan) later | Owner edits without code; free plan doesn't expire |
| Data layer | `src/lib/products.ts`: read Sanity when `PUBLIC_SANITY_PROJECT_ID` is set, else `src/data/products.json` | Site works with no accounts at all |
| Hosting | Cloudflare Pages | Free, unlimited static requests, 500 builds/month |
| Rebuilds | Sanity webhook → Cloudflare deploy hook | Owner publishes, site updates in about a minute |
| Contact form | Web3Forms (access key in `PUBLIC_WEB3FORMS_KEY`), honeypot field, inline thank-you | No server needed |
| Analytics | GA4 (`PUBLIC_GA_ID`) with enhanced measurement for clicks and scrolls, plus one custom `generate_lead` event (sent only after Web3Forms confirms success) because GA4 doesn't see our form submits. Cloudflare Web Analytics enabled from the dashboard, no beacon code | Cloudflare alone can't read UTM tags; enhanced measurement records form_start but not our JavaScript form_submit |
| Backend | None. No Rails, no AWS, no Supabase, no Docker, no AI agents | Not needed for 4 static pages; Supabase free projects pause after a week idle; AWS free tier is time-limited |

Analytics and the form must load only when their env vars are set, so local dev works without keys.

## Design

- Palette (Tailwind `@theme` tokens):
  - `blush` #FDE8EF (page background)
  - `petal` #FBD6E5 (alt sections)
  - `rose` #F7B6C8 (cards, borders)
  - `hotpink` #E75480 (buttons, links)
  - `berry` #9E2A5B (headings, body text on light pink, footer background)
  - `cream` #FFF7F9 (cards)
- Fonts: a rounded serif for headings (e.g. Fraunces) and a clean sans for body (e.g. Nunito or Inter). Load from Google Fonts or @fontsource.
- Mobile first: most visitors come from the Instagram bio link on a phone. Check every page at 375 px wide.
- Contrast: body text in `berry` on light pinks; white text only on `hotpink` or `berry`.
- Logo: `public/images/mock/logo.svg`. Hero: `hero.svg`. About: `about.svg`.

## Pages

- `/` Home: hero (logo, "Homemade desserts, made with love", NYC, buttons "See the menu" and "Order now"), featured products (`featured: true`), how to order in 3 steps (pick, message or form, pay cash/Zelle), short reviews section, Instagram call to action.
- `/menu` (Services): products grouped by category (Cookies, then Candied Fruit), cards with image, name, description, price. Candied fruit card lists the 9 flavors, "choose 2", and toppings +$2.
- `/about`: story (mock, written in a warm first-person voice, clearly a placeholder to replace), about image, values (homemade, made to order, made with love).
- `/contact`: React form (name, email or phone, what they want, date needed, message), Web3Forms submit, honeypot, success and error states; Instagram DM link; "We accept Cash and Zelle".
- Shared layout: header (logo, nav: Home, Menu, About, Contact; mobile menu), footer (Instagram, NYC, payment note, © year).
- SEO: per-page title and description, Open Graph tags, favicon from the logo.

## Build plan (tick off as you go)

1. [x] `npm create astro@latest` in this folder (keep `public/`, `src/data/`, `tools/`, this file), add React and Tailwind integrations
2. [x] Theme tokens and fonts in `src/styles/global.css`
3. [x] `src/layouts/Layout.astro` with header, mobile nav, footer, SEO tags, conditional analytics
4. [x] `src/lib/products.ts` (JSON now, Sanity-ready) and `ProductCard.astro`
5. [x] Home, Menu, About, Contact pages
6. [x] `ContactForm.jsx` with Web3Forms, honeypot, states; `.env.example`
7. [x] `npm run build` passes; check every page at 375 px and 1280 px
8. [x] Push to GitHub, deploy on Cloudflare Pages (build `npm run build`, output `dist`)
9. [ ] Sanity Studio in `studio/` with a `product` schema matching `products.json` fields; import mock data; webhook to Cloudflare deploy hook
   - Done 2026-12-15: Studio at https://kd-delights.sanity.studio (project `hzhn3tvp`, dataset `production`, public), mock data imported, `products.ts` reads Sanity when `PUBLIC_SANITY_PROJECT_ID` is set. Left: `PUBLIC_SANITY_PROJECT_ID` in Cloudflare, Cloudflare deploy hook, Sanity webhook, invite owner.
10. [x] GA4 + Cloudflare Web Analytics; events for form submit and Instagram clicks; test `?utm_source=instagram&utm_medium=bio`
11. [x] README: how to run, env vars, how the owner adds a product
12. [ ] Screenshots and a demo video under 2 minutes for the write-up

## Working notes

- Keep the site free: don't add paid services or anything that needs a running server.
- When the owner sends real prices and photos, only `products.json` (or Sanity) and `public/images/` should need to change.
- Note any place where AI output was wrong or needed fixing; section 12 of the write-up asks for it.
