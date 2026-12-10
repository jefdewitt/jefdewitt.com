# MVP build: completed steps

1. **Inspected the repo.** It held only a README, LICENSE and .gitignore, with no existing Next.js app.
2. **Pulled the Here With You palette** from `herewithyou/templates/with-vercel-website/src/app/(herewithyou)/styles.css`: paper `#f3ece0`, ink `#2b2520`, terracotta `#8c3f24`, Newsreader serif.
3. **Scaffolded Next.js 16.5** (App Router, TypeScript, Tailwind v4, ESLint) and read the bundled Next docs for version changes (Cache Components, async params, `PageProps`).
4. **Built the design system** in `globals.css`:
   - Warm paper and charcoal ink, close to HWY's.
   - Forest/sage as the primary, the complement of HWY's terracotta.
   - HWY's sand tones, used wherever the site points to HWY.
   - Inter for UI text and Newsreader for long-form reading.
5. **Added the shared layout:**
   - Header with the "jef dewitt" wordmark and a dot-separated nav that marks the current page.
   - Footer with a disclaimer and contact links.
   - Skip link and reusable UI primitives.
6. **Built the homepage from the mockup** in this order: hero, tool cards (compass and letter illustrations), articles, projects, personal intro, then links to Work and About.
7. **Created content registries** for site settings, tools (`available`, `external`, `in-progress`), projects, and Explore entries (typed content blocks with labels for lived experience, interpretation and research).
8. **Built What's Mine to Own?** on a reusable `GuidedReflection` engine:
   - One question at a time, with a progress bar.
   - Back, Next and Skip, plus Edit from the summary.
   - Copy to clipboard and Start over.
   - Focus moves to each new question.
   - Nothing is stored or sent.
   - Non-clinical disclaimer, a note about other people's harmful behavior, and the 988 crisis line.
9. **Built the remaining pages:**
   - `/tools`: available tools, plus a "workbench" list of unlinked in-progress tools.
   - `/explore` and `/explore/[slug]`
   - `/projects`, `/work` and `/about`
   - A 404 page.
10. **Added SEO:** per-page metadata, Open Graph, `sitemap.xml` (drafts excluded), `robots.txt`, an SVG icon and `noindex` on drafts.
11. **Marked placeholders clearly:** draft articles, Work experience and skills, the About story, contact links and the HWY URL. No research, credentials or stories were invented.
12. **Verified:**
    - `npm run lint` is clean and `npm run build` passes, with all 15 routes static.
    - Every route returns 200, and unknown routes return 404.
    - Desktop and 390px mobile screenshots checked.
    - Tool flow tested end to end in headless Chrome. Clipboard copy can't be tested headless; it falls back to a "copy manually" message.
13. **Updated the README** with a content how-to, the palette rationale and a pre-launch placeholder checklist.

## Not done (needs your input)

- Real content for the placeholders listed in the README.
- Committing, pushing and connecting the Vercel project.
- Future: a video or portrait in the homepage hero (it's a self-contained block, so media can be added beside it).
