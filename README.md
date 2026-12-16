# jefdewitt.com

Just a lil repo for personal and professional and academic musings.

Small tools, ideas and projects at the intersection of technology, human behavior and human connection. Built with Next.js (App Router), TypeScript and Tailwind CSS. No database, auth, CMS or analytics.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build
```

Deploys to Vercel with default settings. Optionally set `NEXT_PUBLIC_SITE_URL` (defaults to `https://jefdewitt.com`) for metadata, sitemap and robots.

## Where things live

| What | Where |
| --- | --- |
| Design tokens (colors, fonts) | `src/app/globals.css` |
| Name, nav, contact links, Here With You URL | `src/content/site.ts` |
| Tool registry | `src/content/tools.ts` |
| Articles & videos | `src/content/explore/` |
| Projects | `src/content/projects.ts` |
| Reflection tool engine | `src/components/GuidedReflection.tsx` |
| What's Mine to Own? questions | `src/tools/whats-mine-to-own.ts` |

## Common tasks

**Publish an article or video.** Add a file to `src/content/explore/entries/` (copy an existing one), then list it in `src/content/explore/index.ts`. Content is a list of typed blocks: `paragraph`, `heading`, `list`, `quote`, `perspective` (labels a passage as direct experience, interpretation or research), `video` (YouTube ID), `source` (a real, verified citation) and `placeholder`. Set `draft: true` while it's unfinished. Drafts are labelled on the site and kept out of the sitemap and search results. Set `featured: true` to show it on the homepage.

**Add a tool.** Add an entry to `src/content/tools.ts`. Use `status: "in-progress"` until it works; in-progress tools are listed on /tools as "on the workbench" and never linked. A guided, question-by-question tool can reuse `GuidedReflection` with a new config (see `src/tools/whats-mine-to-own.ts`).

**Link Here With You.** Set `hereWithYouUrl` in `src/content/site.ts`. The homepage card and Projects entry become links automatically.

**Fill in contact info.** Set `email`, `github`, `linkedin` and `resume` in `src/content/site.ts`. Links appear in the footer and on /work only when they're set.

## Palette

The palette is designed to sit beside Here With You: similar warm paper and charcoal ink, a forest/sage primary (the complement of HWY's terracotta), and HWY's own sand tones wherever this site points to it. Long-form text uses Newsreader, the serif HWY also uses.

## Placeholders to replace before launch

- `/work`: experience, skills, résumé and contact links
- `/about`: the "Why I'm doing this" story
- The two draft articles in `src/content/explore/entries/`
- Contact links and the Here With You URL in `src/content/site.ts`
