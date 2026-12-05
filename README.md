# Rennexa Innovations LLP

# ROLE

You are a senior product designer, frontend engineer, and technical SEO/AEO specialist.

Perform a production-grade polish and optimization pass on the EXISTING Tribond Innovations LLP website.

This is a refinement, not a redesign. Do not rebuild from scratch or replace the brand identity.

# NON-NEGOTIABLES (PRESERVE)

- Tribond logo, electric-blue + violet palette, Montserrat (headings) / Inter (body) pairing

- Tagline: "Ideas. Engineered into Impact."

- Existing information architecture and URLs (if a URL must change, add a 301 redirect and tell me)

# HONESTY RULES (TRUST)

- Never invent clients, testimonials, case studies, metrics, awards, certifications, team members,

  addresses, phone numbers, registration/LLPIN/GST numbers, or years in business.

- Where proof is missing, use clearly marked placeholders in a separate TODO list for me to fill in

  (e.g. [CONFIRM: registered address]). Never ship fake proof or lorem ipsum.

- Never claim a feature works unless you implemented it AND tested it. Report each feature as

  Verified / Partially working / Not implemented, with evidence.

- Write all copy in plain, specific, human language. Remove filler such as "cutting-edge",

  "seamless", "unlock", "leverage", "revolutionize", "next-gen", and em-dash-heavy AI cadence.

# PHASE 0: AUDIT FIRST

Before changing anything, inspect the codebase and the running site at 360, 390, 768, 1024,

1280, 1440 and 1920 px. Produce a short audit covering:

visual hierarchy issues, spacing/rhythm inconsistencies, template-looking patterns, redundant

cards/gradients/glows, over-rounding, overflow bugs, console errors, a11y failures,

Lighthouse scores (mobile + desktop), and SEO gaps. Then fix in priority order.

# PHASE 1: DESIGN SYSTEM CLEANUP

**Tokens:** Consolidate colors, spacing, radii, shadows, durations, and easings into CSS custom

properties. Use a 4/8 px spacing scale. Define colors in OKLCH or a consistent HSL ramp; verify

the blue/violet are the same brand values, only organized.

**Typography:**

- Fluid type with clamp(); body 16-18 px, line-height 1.5-1.7, measure 60-75ch

- Tight, deliberate heading scale (max ~5 sizes), tracking tightened on large Montserrat headings

- font-display: swap, self-host variable fonts (woff2), subset to Latin, preload only the critical weights

- Use text-wrap: balance on headings and text-wrap: pretty on paragraphs

**Layout:**

- One consistent container width and gutter; consistent section padding scale

- Vary section proportions deliberately (editorial asymmetry, 12-col grid), not a repeating

  "centered heading + three cards" pattern

- Use container queries where components are reused in different widths

**Remove template tells:**

- Cards used only as decoration (use plain dividers, whitespace, numbered lists, or two-column

  editorial rows instead)

- Gradient text and background gradients without a purpose (keep gradient for at most 1-2

  intentional brand moments, e.g. primary CTA or hero accent)

- Glassmorphism, glow blobs, floating orbs, gratuitous icon grids, identical-radius everything

- Radius: pick one small scale (e.g. 4 / 8 / 12 px) and apply it consistently; avoid pill and 24px+ radii except buttons if intentional

- Stock-looking emoji, generic icons; use one consistent icon set at one stroke weight

**Components:** Consistent buttons (primary/secondary/text), clear focus states, form fields with

visible labels, one nav pattern, one footer pattern.

# PHASE 2: MOTION SYSTEM (Motion / motion.dev)

Use the Motion library (formerly Framer Motion) consistently. Define motion tokens once and reuse:

- Easing: cubic-bezier(0.22, 1, 0.36, 1) for entrances; ease-in-out for state changes

- Durations: 150-200 ms micro-interactions, 400-700 ms reveals; stagger 40-80 ms, max ~6 items

- Reveal pattern: opacity 0→1 plus 12-24 px translateY, once per element (viewport: { once: true, margin: "-10%" }), animate only transform and opacity

- Hero: one orchestrated, quiet entrance; no looping background animation

- Scroll: use useScroll/useTransform sparingly (e.g. nav shrink, progress, one parallax-free section

  pin if it serves content). Prefer native CSS scroll-driven animations (animation-timeline) as progressive enhancement

- Hover: purposeful only (link underline draw, button state, row arrow shift); no scale-up cards

- Page/section transitions: View Transitions API for same-document and cross-document navigation

  where supported, with a graceful fallback

- Mobile menu: Motion-animated open/close with focus trap, Escape to close, scroll lock, inert on background content, restore focus on close

- Accessibility: respect prefers-reduced-motion (use MotionConfig reducedMotion="user" and a CSS

  fallback); reduced mode = instant or simple fades, no transforms

- Performance: no layout-triggering animations, no CLS from reveals (reserve space), will-change

  only during animation, lazy-load Motion features (LazyMotion + domAnimation) to keep bundle small

- Remove any animation that does not clarify structure, guide attention, or confirm an action

# PHASE 3: SEO (TECHNICAL + ON-PAGE)

- Unique <title> (≤60 chars) and meta description (140-160 chars) per page, written for humans

- Exactly one <h1> per page; logical h2/h3 hierarchy; descriptive, not keyword-stuffed

- Canonical tags, clean lowercase hyphenated URLs, trailing-slash consistency

- robots.txt and XML sitemap.xml (accurate lastmod), submitted-ready; noindex only where intended

- Open Graph + Twitter card tags with a properly sized OG image (1200×630) that uses the real logo

- Favicon set (SVG + ICO + Apple touch icon), web app manifest, theme-color

- lang="en" (consider en-IN) and hreflang only if multiple language versions exist

- Descriptive internal linking: each service page linked from nav, footer, and relevant body copy

  with meaningful anchor text; add breadcrumbs on inner pages

- Images: width/height set, modern formats (AVIF/WebP) with fallback, meaningful alt text

  (empty alt for decorative), lazy-load below the fold, fetchpriority="high" on the LCP image only

- Custom 404 page with helpful links; no soft 404s; no broken links or redirect chains

- Core Web Vitals targets: LCP < 2.5 s, INP < 200 ms, CLS < 0.1; Lighthouse ≥ 95 on

  Performance, Accessibility, Best Practices, SEO (report actual numbers, mobile and desktop)

- Optional: Speculation Rules API for prefetching likely next pages; preconnect only to origins actually used

# PHASE 4: AEO / GEO (ANSWER & AI-SEARCH READINESS)

- Answer-first copy: each service page opens with a 40-60 word plain-language definition of what

  the service is, who it is for, and what the engagement looks like

- Add "Questions we're asked" sections (real, useful questions on scope, process, timelines,

  engagement models, tech stack, pricing approach). Answers must be honest and specific, with no invented figures

- Structured data (JSON-LD), validated with Google's Rich Results Test and Schema Markup Validator:

  - Organization (name, legalName "Tribond Innovations LLP", url, logo, sameAs for real profiles only, contactPoint)

  - WebSite, WebPage, BreadcrumbList

  - Service for each offering (provider linked to Organization, areaServed, description)

  - FAQPage where visible FAQ content exists (schema must match visible text exactly; note Google

    limits FAQ rich results, but the markup still helps machine parsing)

  - Only mark up what is visible on the page; no fake ratings, reviews, or aggregateRating

- Entity consistency: same company name, description, logo, and contact details across the site,

  footer, schema, and meta tags (NAP consistency)

- Allow reputable crawlers (including AI/search bots) in robots.txt unless I say otherwise;

  add an /llms.txt summarizing the company, services, and key URLs (treat as optional, low-risk)

- Use semantic HTML (header, nav, main, article, section, footer, address, time, dl/ul/ol, table

  where data is tabular) so content is extractable

- Make key content render server-side or statically, not only after JS runs; verify with "view source"

- Add visible "last updated" dates where content is dated; add an About page covering who is behind the company only with details I confirm

# PHASE 5: TRUST & CREDIBILITY (WITHOUT FABRICATION)

- Clear company identity block: legal name, LLP status, registered office, contact email/phone

  (placeholders if unknown), business hours/time zone

- Footer: Privacy Policy, Terms, and Cookie notice pages (draft sensible templates, clearly marked

  "review with legal counsel"); cookie banner only if non-essential cookies/analytics are actually used

- Process transparency: how an engagement works (discovery → scoping → build → handover), written

  in concrete steps without invented timelines

- Honest proof slots: components ready to display real testimonials, logos, and case studies,

  hidden/empty until I supply verified content

- Contact: real, working form with labels, inline validation, success/error states, spam

  protection (honeypot or Turnstile/hCaptcha), and a visible fallback email link

- No dark patterns, no fake urgency, no unverified badges (SSL/"secure" seals, "trusted by")

# PHASE 6: FUNCTIONAL VERIFICATION (WITH EVIDENCE)

Test and report on each item at desktop and mobile:

1. Primary nav, active states, logo link, skip link

2. Every service link and its target page/anchor (run a link checker)

3. Project inquiry flow end to end (CTA → form → submit → confirmation → where the message actually goes)

4. Contact form: empty, invalid, valid, and error-state submissions; keyboard-only submission

5. Mobile menu: open/close, focus trap, Escape, scroll lock, link navigation, resize behavior

6. Footer links, social links (real profiles only), copyright year

7. No horizontal overflow at any width from 320 to 1920 px

8. Console: zero errors and warnings; no failed network requests; no mixed content

9. Accessibility: WCAG 2.2 AA; semantic landmarks, visible focus, contrast ≥ 4.5:1 body / 3:1 large,

   touch targets ≥ 44 px, labels/aria only where needed, correct heading order, zoom to 200% and text-spacing safe; run axe + keyboard walkthrough + a screen-reader spot check

10. prefers-reduced-motion, prefers-color-scheme (only if dark mode already exists), and forced-colors sanity check

11. Performance: Lighthouse before/after, bundle size, no render-blocking assets, no layout shift on load

12. Cross-browser: latest Chrome, Safari (including iOS), Firefox; verify 100dvh behavior and safe-area insets on mobile

# SECURITY & HYGIENE

Security headers if hosting allows (CSP, HSTS, X-Content-Type-Options, Referrer-Policy,

Permissions-Policy), rel="noopener noreferrer" on external links, no exposed keys, no unused dependencies, no dead CSS/JS.

# DELIVERABLES

1. The updated code, with a concise commit-style changelog grouped by phase

2. Before/after audit table (Lighthouse, CWV, a11y issues, console errors)

3. A feature verification table: Verified / Partial / Not implemented, with how it was tested

4. A TODO list of every placeholder that needs real information from me (legal details, contact info, proof, social links)

5. A short list of recommended next steps (e.g. case studies, blog/insights, Search Console + Bing Webmaster setup, analytics with consent)

# STYLE BAR

The result should feel editorial, deliberate, calm, and human-designed: generous whitespace,

confident typography, restrained color, motion that clarifies rather than decorates.

When in doubt, remove rather than add. Ask me one concise question only if truly blocked; otherwise state your assumption and proceed.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://tribond-blueprint-studio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a4429486-23ce-5714-968a-a54402ae3325).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
