# KD Delights Online Menu

A free, phone-friendly menu and order-request site that helps KD Delights, a homemade dessert shop in New York City, turn Instagram visitors into orders.

**Partner:** KD Delights, a homemade dessert shop in NYC from a Lehman Student

**Team:** Yangel Aguilera

**Live demo:** https://kd-delights.pages.dev

## How to use this draft

The site is live at https://kd-delights.pages.dev with sample data, a working contact form, Instagram tracking, and an editing dashboard (Sanity) that rebuilds the site whenever the owner publishes a change. The owner has now been reached. They asked for a site that showcases their products, that they own, that they can update easily themselves, and that costs nothing to run.

Still to do before handing in: handing every account over to the owner (sections 6 and 8), the date and the owner's own words in Conversation #1 (section 2), screenshots and a demo video (section 9), owner feedback on the live site (section 10), and rewriting section 12 in your own voice.

## 1. About the Partner

KD Delights is a homemade dessert shop in New York City that sells only through Instagram ([@kd.delights\_](https://www.instagram.com/kd.delights_)). Customers order by DM and pay with cash or Zelle. The whole menu lives in three story highlights: Reviews, Candied Fruit and Cookies.

- **What they do:** specialty cookies and candied fruit, plus dessert orders for events, school event
- **Who their customers are:** people in NYC, including students and school groups.
- **What they want to grow or improve:** get the menu out of story highlights, where new visitors may never tap, into one page that is always visible. Show the good reviews, make ordering clearer than "DM to order", and measure how many visitors Instagram brings.

### Product catalog

Names, flavors and the topping charge are real. The other prices are not shown on Instagram; the site uses placeholder prices until the owner confirms them.

| Product | Line | What it is | Price |
| --- | --- | --- | --- |
| S'mores Cookie | Cookies | Chocolate chip cookie, toasted marshmallow, chocolate square | not listed |
| Cookie Monster | Cookies | Blue cookie, white drizzle, mini cookie on top | not listed |
| Oreo Red Velvet | Cookies | Red velvet, white drizzle, Oreo pieces | not listed |
| Strawberry Crunch | Cookies | Pink cookie, strawberry crunch crumble, white drizzle | not listed |
| M&M Cookie | Cookies | Classic cookie with M&Ms | not listed |
| Chocolate Cake | Cookies | Chocolate cake cookie, frosting, sprinkles | not listed |
| Cookies & Cream | Cookies | Oreo chunks, white drizzle, cookies-and-cream chocolate | not listed |
| Triple Chocolate | Cookies | Dark chocolate cookie, chocolate and white chips | not listed |
| Candied Fruit | Candied Fruit | Candy-coated fruit such as strawberries; choose 2 flavors | not listed; toppings +$2 |

- **Candied fruit flavors:** Watermelon, Strawberry Kiwi, Green Apple, Tropical Punch, Pineapple, Peach, Cherry, Pomegranate, Lemonade.
- **Toppings (+$2):** Pop Rocks, Jolly Ranchers, Nerds, lollipop, gummies.

## 2. Discovery Log

Discovery started with background research on the owner’s public Instagram, before the owner was available, and continued with a conversation with the owner.

### Background research · December 15, 2026 · public Instagram profile and story highlights (@kd.delights\_)

- **Their goals (inferred):** take more orders from people who find them on Instagram, and look like a real dessert shop. The bio presents KD Delights as a "Dessert shop", not a hobby account.
- **How the work happens today:** customers see stories, then DM to order (the bio says "Dm to order"). Payment is cash or Zelle. The menu, flavors and topping charge live only in three story highlights: Reviews, Candied Fruit and Cookies.
- **Pain points (inferred, no numbers available):** with only 1 post and 50 followers, new visitors see almost nothing on the profile itself. The menu sits behind highlight taps, and no cookie or candied fruit prices are listed, so every order has to start with questions in DMs.
- **Tools they use now:** Instagram (stories, highlights, DMs), Zelle, cash.
- **What they've tried / wish existed:** they built menu graphics for the highlights (a flavor list, a toppings note, photo grids of 8 cookies) and saved customer shout-outs as a Reviews highlight. This shows they already want an organized menu and social proof in one place.
- **Best quote:** "Made with love" (Instagram bio)

### Conversation #1 · \[date\] · \[in person / phone / DM\] · with the owner

- **Their goals:** a website that showcases their products, that they own, that they can update easily themselves, and that is free to run.
- **How the work happens today:** customers find them on Instagram, DM to order and pay with cash or Zelle; the menu lives in story highlights. \[add anything the owner corrected or added\]
- **Pain points (how often · what it costs):** \[add what the owner said, e.g. how many order DMs a week, or questions they answer again and again\]
- **Tools they use now:** Instagram (stories, highlights, DMs), Zelle, cash.
- **What they’ve tried / wish existed:** a place of their own, outside Instagram, to show their treats, which they control and can change without asking anyone for help.
- **Best quote:** “\[the owner’s own words\]”

## 3. Workflow Map (today)

```mermaid
flowchart LR
  A["Customer sees a post<br/>(start of every order)"] --> B["Customer sends a DM<br/>🔁 same questions every time"]
  B --> C["Owner replies by hand<br/>🔴 prices, flavors, dates"]
  C --> D["Details go back and forth<br/>❌ dates and sizes mixed up"]
  D --> E["Order noted somewhere<br/>🕳️ DMs get buried, notes lost"]
  E --> F["Payment, bake, hand over<br/>(cash or Zelle)"]
```

🔴 slow · 🔁 repetitive · ❌ error-prone · 🕳️ falls through the cracks

This is a first guess at how an order happens now. Walk through it with the owner, fix the steps, and add how often each pain happens.

## 4. Problem Statement

When someone finds KD Delights on Instagram and wants to order, the owner struggles to show them the full menu, flavors and prices, so every order has to start with questions in DMs. \[Add any numbers the owner gave, e.g. order DMs a week.\] The scale is clear from their Instagram: 8 cookies, 9 candied fruit flavors and a topping charge are spread across three story highlights, and no cookie or fruit prices are listed anywhere. This happens because story highlights are the only place the menu lives, on a profile with 1 post that new visitors may never tap into. Right now they rely on “Dm to order” in the bio and menu graphics in highlights, but highlights are easy to miss, don’t show prices, and each new customer still needs a back-and-forth to learn what’s available and what it costs.

**They'll know this is solved when:** new customers message already knowing what they want and the price, and the owner can count each week how many order requests came from Instagram.

## 5. Existing vs Desired Solutions

| Area | Today (existing) | Desired | Gap |
| --- | --- | --- | --- |
| Showing services | Instagram posts and highlights \[confirm\] | One page with every service, photo and description | No single, organized list |
| Getting in touch | DMs and comments \[confirm\] | A contact form that goes straight to email | Inquiries get mixed in with other DMs |
| Updating content | Posting on Instagram | Owner uploads a photo and description in a few minutes, no code | Nothing outside Instagram to update |
| Knowing what works | Instagram Insights only | Visitors and clicks that came from Instagram | No view of what happens after someone taps the bio link |
| Looking professional | Instagram profile | Own site in the brand's pink colors, own domain later | No home outside Instagram |

**Solution type: a mix.** Free existing tools do the heavy lifting (hosting, content manager, form service, analytics), joined by a small custom site. This fits because the owner has no budget for software or a developer to maintain a server, and needs to update content without help.

## 6. Features & Benefits

| Feature (what it does) | Benefit for the partner | MVP or Later? |
| --- | --- | --- |
| Menu page: a picture, name, description and price for every cookie and the candied fruit, with flavors and toppings | Showcases every product in one place instead of story highlights | MVP (built) |
| Owner editing dashboard (Sanity): add, edit or remove products and upload photos from a phone or laptop | The owner updates the menu themselves in minutes, no code and no developer | MVP (built) |
| Owner owns every account: GitHub, Cloudflare, Sanity, Web3Forms and Google Analytics in the owner's name | The site belongs to the business, not to the student who built it | MVP |
| Contact and order form that emails the owner (Web3Forms) | Requests arrive in one inbox with name, item and date needed | MVP (built) |
| Instagram traffic tracking: tagged bio link, GA4 page views, outbound clicks and a lead event per request | The owner sees how many visitors and order requests Instagram brings | MVP (built) |
| About page with the business story | Builds trust with first-time buyers | Built (placeholder story until the owner writes theirs) |
| Custom domain, e.g. kddelights.com | Looks professional, easy to remember | Later (only paid item, about $10 to $12 a year) |
| Online ordering and payment | Take deposits without DMs | Later |

**MVP:** menu page, owner editing dashboard, owner-owned accounts (the three things the owner asked for: showcase, easy updates, ownership, all free), plus the contact form and Instagram tracking already built.

**Later:** custom domain, online ordering and payment.

**Not doing:** a custom backend server, customer accounts, a mobile app. A server (Rails, AWS) would add cost and upkeep, and the owner asked for something free and easy to run.

## 7. Tech Stack & Architecture

**Surface:** Web, built for phones first.

**Why:** customers tap the link in the Instagram bio, so almost every visit starts on a phone. The owner updates content from a phone or laptop through a web dashboard.

| Piece | Choice | Why |
| --- | --- | --- |
| Front end / interface | Astro + Tailwind CSS | Fast, static pages that load quickly on phones; easy to style in shades of pink |
| Back end / automation logic | None to run. Cloudflare rebuilds the site on every push to GitHub and whenever the owner publishes in Sanity (a Sanity webhook calls a Cloudflare deploy hook) | No server to pay for, patch or keep awake |
| Data | Sanity (free plan): products and photos, edited by the owner; products.json kept as a fallback | Gives the owner an editing dashboard with photo uploads, on a free plan that does not expire; no database or server of our own |
| Outside services / APIs | Web3Forms or Formspree (contact form), Google Analytics 4 (UTM tracking), Cloudflare Web Analytics (simple visitor counts) | Free tiers cover a small business; GA4 can tell Instagram visits apart through a tagged bio link |
| Hosting / where it runs | Cloudflare Pages | Free, with unlimited requests for static files and 500 builds a month |

### Architecture

```mermaid
flowchart LR
  subgraph owner["Owner updates"]
    O["Owner<br/>adds a photo and description"] --> S["Sanity<br/>stores the content,<br/>pings on publish"]
    S -->|webhook| CF["Cloudflare Pages<br/>rebuilds and hosts the site"]
  end
  subgraph visit["Customer visit"]
    C["Customer<br/>sees a post on Instagram"] --> B["Bio link<br/>tagged with UTM"]
    B --> W["KD Delights site<br/>Home, Menu, About, Contact"]
    W --> GA["Analytics<br/>GA4 + Cloudflare:<br/>visits, clicks, leads"]
  end
  subgraph contact["Contact request"]
    F["Contact form"] --> W3["Web3Forms<br/>free form service"]
    W3 --> M["Owner's email<br/>request arrives in one inbox"]
  end
  CF --> W
  W --> F
```

All three rows are live. When the owner publishes a change in Sanity, a webhook calls a Cloudflare deploy hook and the updated site is live in about a minute; pushes to GitHub rebuild it too. Everything is a free managed service.

Supabase was considered and left out: free projects pause after a week with no activity, which could take a quiet small-business site offline.

## 8. Solution Brief (for KD Delights)

**The problem we heard:** your menu, flavors and prices live in Instagram story highlights that new followers may never tap, so almost every order starts with the same questions in your DMs. You want a place of your own to show your treats, that you can update easily, and that doesn’t cost anything.

**What we're building:** a website for KD Delights, in the brand's pink colors, that shows every service with photos, tells your story, and lets customers send a request straight to your email. You own it: every account is in your name, and you can change the menu yourself.

**How it will help:** customers can see what you offer before they message, so you answer fewer repeat questions. Requests arrive in one inbox instead of getting lost in DMs. You can also see how many people came from your Instagram each week.

**What you'll need to do:** send us your real prices and a few photos so we can replace the samples, and put the website link in your Instagram bio. Create a few free accounts in your name (we’ll do it together) so the site belongs to you, then use a simple editing page to add or change treats yourself. Everything else runs on its own.

**What it won't do (yet):** take payments or online orders, or send automatic replies. It costs nothing to run; a custom web address like kddelights.com would be about $10 to $12 a year if you want one later.

## 9. Demo

Add once the site is live:

- Live link: https://kd-delights.pages.dev (mock data and illustrations until the owner confirms)
- Screenshots of Home, Services and Contact on a phone
- A video under 2 minutes showing the full flow: owner adds a service in Sanity, the site rebuilds, the new service appears, a test contact form arrives in email, and the visit shows up in Google Analytics as Instagram

## 10. Partner Feedback

**Not collected yet:** the live site hasn’t been shown to the owner yet. The live site, https://kd-delights.pages.dev, is ready to show them.

**Plan:** send the link by Instagram DM with three questions: what looks right, what's wrong or missing, and what prices and photos should replace the samples. Record their replies here word for word.

**Date and format:** \[date\] · \[Instagram DM / call\]

- "Quote 1"
- "Quote 2"

**What worked:** · **What didn't / was confusing:** · **What they'd want next:**

## 11. Team (pairs only)

Solo project. I did discovery, design, the build, deployment and this write-up.

## 12. What We Learned

Draft from the project notes; rewrite it in your own voice.

**What I didn't know at first.** I've built full-stack apps with React, Redux, Rails and AWS, so my first instinct was a backend and image storage. For a four-page menu site with a contact form, none of that was needed. The whole site runs free on managed services: Astro on Cloudflare Pages, Web3Forms for the form, and Google Analytics for tracking. I also learned that Supabase's free projects pause after a week with no activity, which ruled it out for a quiet small-business site.

**How I figured it out.** I planned the stack and the write-up with Claude in chat, then built the site in VS Code with Claude Code in the terminal, working from a CLAUDE.md file that held every decision and the build plan. I read Cloudflare, Supabase, Sanity and Google Analytics documentation to check free-plan limits.

**Lessons from setup.**

- Astro builds `PUBLIC_` environment variables into the pages, so after adding a key in Cloudflare the site has to be redeployed before it changes.
- Google shows two IDs: the `G-` Measurement ID is for GA4; the `GTM-` ID is for Tag Manager, which this site doesn't use.
- GA4's enhanced measurement already tracks outbound clicks and form interactions, so the Instagram links needed no custom code.
- A UTM-tagged bio link (`?utm_source=instagram&utm_medium=bio`) is what lets GA4 separate Instagram visitors from everyone else.

**Where the AI got it wrong or needed checking.**

- It couldn't read the Instagram page (Instagram blocks automated tools), and a web search found nothing, so I recorded my screen scrolling through their highlights and shared the video instead.
- One of its generated product images (M&M Cookie) didn't render because of an unescaped "&" in the SVG file, and the About image's background didn't fill the frame. Both were fixed after checking the images visually.
- When it checked the live contact page after I added the form key, it still saw the old "coming soon" notice, probably a cached copy. I confirmed in a private window that the form worked.
- Free-plan limits change often, so I checked each provider's own pricing page rather than relying on the AI's memory.
- To avoid double counting, the AI removed the custom `generate_lead` form event, assuming GA4's automatic tracking would catch form submits. It hadn't been tested. GA4 Realtime then showed `form_start` but no `form_submit`, because the form sends with JavaScript instead of loading a new page. So the custom event was restored, firing only after Web3Forms confirms success. Lesson: test tracking in Realtime before removing anything.

**What I'd do differently.** Line up the partner before starting: the owner wasn’t available at first, so I built with mock data and only learned their priorities (ownership, easy updates, free) afterwards. The free, no-server stack happened to fit them. Next time I'd get photos, prices and a short interview in the first week, and build the Sanity editing dashboard with the owner so they can keep the menu up to date themselves.

## Build plan: 5 days, solo

The plan is about 15 hours over 5 days. Days 2 and 3 are build work you control; days 1 and 4 depend on when the owner can meet, so book those first.

### Before day 1 (30 min)

- [ ] Message the owner to book a 30-minute discovery talk (day 1) and a feedback session (day 4)
- [ ] Ask them to send ahead: logo, 6 to 10 photos, service list with prices or "message for a quote", their story, contact email

### Day 1: Discovery and setup (2–3 h)

- [ ] Hold the discovery talk and fill in Conversation #1 (section 2)
- [ ] Walk through the workflow map with them and correct it (section 3)
- [ ] Update sections 1 and 4 with real details and numbers
- [ ] Create accounts: GitHub, Cloudflare, Sanity, Web3Forms, Google Analytics

### Day 2: Site and content system (5–6 h)

- [x] Run `npm create astro@latest`, then add the Tailwind and React integrations
- [x] Set the pink palette in the Tailwind config: blush #FDE8EF, rose #F7B6C8, hot pink #E75480, berry #9E2A5B
- [x] Build the shared layout (header, nav, footer with Instagram link) and the Home, About, Services and Contact pages
- [x] Push to GitHub, connect Cloudflare Pages, and confirm the pages.dev address loads
- [x] Create a Sanity Studio with a `service` schema: title, image, description, price (optional), sort order
- [x] Fetch services with GROQ at build time and render the Services grid with Sanity image URLs
- [x] Add a Cloudflare deploy hook and a Sanity webhook on publish; check that a new service goes live

### Day 3: Form, analytics, real content (3–4 h)

- [x] Connect the contact form to Web3Forms with a honeypot field and a thank-you message; send a test
- [x] Add GA4 and Cloudflare Web Analytics to the layout; track form submits and Instagram link clicks as events
- [ ] Load the owner's real photos and text into Sanity
- [ ] Check every page at phone width, compress images, set page titles and descriptions
- [x] Test the bio link `?utm_source=instagram&utm_medium=bio` and confirm it shows as Instagram in GA4 real-time

### Day 4: Owner feedback and handover (2–3 h)

- [ ] Show the site on the owner's phone and write down their reactions word for word (section 10)
- [ ] Have them add a service in Sanity while you watch
- [ ] Fix what they ask for, then put the tagged link in their Instagram bio
- [ ] Record the demo under 2 minutes: add a service, site updates, form sent, email arrives, visit shows in GA4 (section 9)

### Day 5: Write-up (2 h)

- [ ] Update sections 5 to 8 with what changed after discovery and feedback
- [ ] Write section 12, including where AI got things wrong
- [ ] Mark section 11 "Solo project"
- [ ] Optional: buy and connect a custom domain
