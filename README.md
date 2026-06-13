# Aladdin's Law Firm — Astro

A static (SSG) Astro port of the Laravel/Blade **alauddinlaw** site. Same design, copy, content,
and images as the original — rebuilt with Astro best practices (components, content collections,
typed data, Tailwind v4, Alpine.js).

## Tech stack

- **Astro 6** (static output)
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — theme/colors ported from the Laravel `app.css`
- **Alpine.js** + `@alpinejs/intersect` — scroll-reveal, counters, mobile menu, form state
- **Font Awesome** (free) — icons
- **@astrojs/sitemap** — auto sitemap

## Commands

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Start dev server at `localhost:4321`        |
| `npm run build`   | Build the static site to `./dist/`          |
| `npm run preview` | Preview the production build locally        |

## ⚠️ One required setup step — contact forms

All forms post to **[Web3Forms](https://web3forms.com)** (a free static-friendly form backend).
Create a free access key and set it in [`src/data/site.ts`](src/data/site.ts):

```ts
web3formsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
```

Until you do, form submissions will fail (the UI still works). Inquiries are emailed to the address
you register with Web3Forms.

## Project structure

```
src/
  data/
    site.ts          # Global settings + header/footer nav (from Laravel SettingSeeder)
    sections.ts      # Home/page section content (from Laravel SectionSeeder)
  content/
    services.json    # 7 practice-area pages (from PageSeeder)
    blog.json        # Blog posts (from BlogPostSeeder)
  content.config.ts  # Content collection schemas (services, blog)
  components/
    Header.astro  Footer.astro  PageHero.astro
    ui/            # ContactForm, CtaSection, RevealOnScroll, AnimatedCounter
    home/          # Hero, TrustSignals, FirmOverview, PracticeAreas, WhyChooseUs,
                   # Urgency, Results, SoundFamiliar, FreeCaseEvaluation, GetInTouch, BlogCards
  layouts/Layout.astro
  pages/
    index.astro            # Home
    about-us.astro  contact-us.astro  practice-areas.astro
    terms-of-service.astro  privacy-policy.astro
    [slug].astro           # Service pages (car-accident, truck-accidents, …)
    blog/index.astro  blog/[slug].astro
    404.astro
  styles/global.css        # Tailwind theme + custom utilities + prose styles
public/images/             # All site images, downloaded locally
```

## Editing content

- **Text / nav / contact info** → `src/data/site.ts` and `src/data/sections.ts`
- **Practice-area pages** → `src/content/services.json`
- **Blog posts** → `src/content/blog.json`
- **Images** → `public/images/` (referenced by `/images/...`)
