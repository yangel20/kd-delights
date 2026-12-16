# KD Delights website

The website for **KD Delights**, a homemade dessert shop in New York City that
takes orders through Instagram ([@kd.delights_](https://www.instagram.com/kd.delights_)).
It has four pages, Home, Menu, About and Contact, and an order form that emails the owner.

Live site: <https://kd-delights.pages.dev>

> **Sample content.** Prices, photos and the About story are placeholders until
> the owner sends real ones. Placeholder prices show a "sample price" tag on the
> site. Product pictures are illustrations, not photos.

## How it's built

| Part | Tool |
|---|---|
| Site | [Astro](https://astro.build) (static pages), React for the contact form |
| Styling | Tailwind CSS v4 |
| Content | [Sanity](https://www.sanity.io) (free plan) for the menu; `src/data/products.json` as the fallback and for business details |
| Contact form | [Web3Forms](https://web3forms.com) (no server needed) |
| Hosting | Cloudflare Pages (free) |
| Analytics | Google Analytics 4 and Cloudflare Web Analytics |

Running the site is free. The only optional cost is a custom domain.

## Run it locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:4321>. Pages reload as you edit. Press `Ctrl+C` to stop.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run dev -- --host` | Same, and also show a network address to open on your phone (same Wi-Fi) |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built `dist/` folder, to check the build before deploying |

The site runs with no accounts or keys. Without them the order form shows a
"DM us on Instagram" message and its button is disabled, and no analytics load.

## Environment variables

Copy `.env.example` to `.env` and fill in what you have. All are optional.

| Variable | What it's for | If it's empty |
|---|---|---|
| `PUBLIC_WEB3FORMS_KEY` | Access key from web3forms.com. Form messages are emailed to the address the key was created with. | The form asks people to DM on Instagram instead |
| `PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-XXXXXXXXXX`) | No GA script loads |
| `PUBLIC_SANITY_PROJECT_ID` | `hzhn3tvp`. The menu (categories and products) is read from Sanity at build time. | The menu comes from `src/data/products.json` |
| `PUBLIC_SANITY_DATASET` | Sanity dataset | `production` |
| `PUBLIC_SITE_URL` | The public address, used for share previews and the sitemap. Set it if you add a custom domain. | `https://kd-delights.pages.dev` |

These values are built into the pages, so they're public. Never put a secret
in a `PUBLIC_` variable. `.env` is in `.gitignore`, so it isn't committed.

## Deploy

The site deploys to Cloudflare Pages automatically. **Every push to `main` rebuilds
and publishes it in about a minute.** Pushes to other branches get a preview address.

Cloudflare Pages project settings (Workers & Pages → kd-delights → Settings):

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variables | `NODE_VERSION` = `22`, plus `PUBLIC_WEB3FORMS_KEY`, `PUBLIC_GA_ID` and `PUBLIC_SANITY_PROJECT_ID` |

After you add or change an environment variable in Cloudflare, redeploy
(Deployments → latest → **Retry deployment**). The values are read at build time.

Analytics:
- **GA4**: enhanced measurement tracks page views, outbound clicks (Instagram links)
  and scrolls. GA4 doesn't see the contact form's submits (it records `form_start`
  but not `form_submit`), so the form sends one custom `generate_lead` event after
  Web3Forms confirms a message was sent. Mark `generate_lead` as a key event in GA4
  to count orders. Use this link in the
  Instagram bio so visits show up as Instagram traffic:
  `https://kd-delights.pages.dev/?utm_source=instagram&utm_medium=bio`
- **Cloudflare Web Analytics**: turned on in the Cloudflare dashboard. No code needed.

## Edit the menu (owner, no code)

The menu lives in Sanity. Open the Studio at **<https://kd-delights.sanity.studio>**
and log in with the account you were invited with.

- **Change a product**: *Menu by category* → pick the category → pick the product.
  Edit the fields and press **Publish**.
- **Add a product**: open the category and press **+** (top of the list). Fill in
  the name, click **Generate** next to ID, upload a photo, write a description
  and set the price. Press **Publish**.
- **Price not confirmed yet?** Leave **Sample price** on; the site shows a
  "sample price" tag. Turn it off when the price is real. Leave the price
  empty to show "DM for price".
- **Show on the home page**: turn on *Show on the home page*.
- **Order**: *Order in its category*, 1 is first.
- **Remove a product**: open it, then the **⋯** menu → **Delete**.

After **Publish**, the website rebuilds automatically and shows the change in
about a minute or two.

### Studio for developers (`studio/`)

```bash
cd studio
npm install
npm run dev        # local Studio at http://localhost:3333
npm run deploy     # publish to kd-delights.sanity.studio
```

The schemas are in `studio/schemaTypes/` and match `products.json`.
`npm run import-mock` was used once to copy the 9 mock products and pictures into
Sanity. **Don't run it again** after the owner starts editing: it overwrites those
9 products with the mock versions. Invite the owner in sanity.io/manage →
KD Delights → Members.

## Replace the mock products and images

With `PUBLIC_SANITY_PROJECT_ID` set (the live site), do this in the Studio
(see above). The rest of this section is for the JSON fallback, and for the
business details, reviews and home and about pictures, which stay in the repo.

### Products and prices: `src/data/products.json`

Each product looks like this:

```json
{
  "id": "smores-cookie",
  "name": "S'mores Cookie",
  "category": "cookies",
  "description": "Chocolate chip cookie topped with toasted marshmallow...",
  "price": 4.0,
  "priceIsPlaceholder": true,
  "image": "/images/mock/smores-cookie.svg",
  "featured": true,
  "order": 1
}
```

| Field | Meaning |
|---|---|
| `price` | Price in dollars. Use `null` to show "DM for price" instead. |
| `priceIsPlaceholder` | `true` shows the "sample price" tag. **Set it to `false` when the owner confirms the price.** |
| `image` | Path to the picture inside `public/` (see below) |
| `featured` | `true` shows the product on the home page |
| `order` | Position within its category (1 is first) |
| `category` | `cookies` or `candied-fruit` (listed under `categories`) |

- **To add a product,** copy an existing entry, give it a new unique `id`, and change the fields.
- **To remove one,** delete its entry.
- **Candied fruit** also has an `options` block with the flavor list, how many to choose, and the toppings and their extra cost.
- **Business details** are in the `business` block at the top: tagline, Instagram link and payment methods.
- **Reviews** in the `reviews` block are shown as short summaries with no names. Keep them paraphrased unless the reviewer gives permission to quote them.

Once every price is real, you can also remove the "sample price" notice near
the top of `src/pages/menu.astro`.

### Photos: `public/images/`

1. Only use photos the owner has sent or approved.
2. Put them in a new folder, `public/images/products/`, as `.jpg` or `.webp`.
   Square photos about 1200 × 1200 px work best, because cards crop to a square.
3. Point each product's `image` at the new file, e.g. `"/images/products/smores-cookie.jpg"`.
4. To change the home page hero or the About picture, update `heroImage` and
   `aboutImage` in the `business` block. The logo is `logo`.
5. Once nothing uses the mock pictures, delete `public/images/mock/`. Before you
   do, replace the link-preview image `og.png` (1200 × 630) and
   `public/apple-touch-icon.png` (180 × 180), and update the path in
   `src/layouts/Layout.astro` if you move `og.png`.

### About story: `src/pages/about.astro`

Replace the three placeholder paragraphs with the owner's own story, and
delete the "Placeholder story" badge above them.

### Check and publish

```bash
npm run build     # must finish with "Complete!"
git add -A && git commit -m "Update menu with real prices and photos"
git push          # Cloudflare rebuilds the live site
```

## Project layout

```
public/            images, robots.txt, icons (served as-is)
src/data/          products.json: business details, reviews, fallback menu
src/lib/           products.ts: reads the menu from Sanity or products.json
studio/            Sanity Studio (schemas, import script); deployed separately
src/layouts/       Layout.astro: header, menu, footer, SEO tags, GA4
src/components/    ProductCard.astro, ContactForm.jsx
src/pages/         index, menu, about, contact, 404
tools/             make_images.py, regenerates the mock illustrations
```
