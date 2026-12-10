import Link from "next/link";

import { getTheme, type Entry } from "@/content/explore";

import { Arrow } from "./ui";

/** Divided list of articles and videos, as on the homepage and Explore. */
export function EntryList({ entries, headingLevel = "h3" }: { entries: Entry[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <ul className="divide-y divide-rule">
      {entries.map((entry) => (
        <li key={entry.slug} className="first:pt-0">
          <article className="group relative flex items-start justify-between gap-6 py-7">
            <div>
              <Heading className="text-[1.375rem] font-medium leading-snug tracking-[-0.01em]">
                <Link
                  href={`/explore/${entry.slug}`}
                  className="underline decoration-transparent underline-offset-4 transition-colors after:absolute after:inset-0 group-hover:decoration-sage"
                >
                  {entry.title}
                </Link>
              </Heading>
              <p className="mt-2 text-[1.0625rem] text-ink-faint">
                {entry.format === "video" && <>Video · </>}
                {entry.themes.map((t) => getTheme(t).label).join(" · ")}
                {entry.draft && (
                  <>
                    {" "}
                    · <span className="italic">Draft</span>
                  </>
                )}
              </p>
            </div>
            <span className="pt-1 text-lg text-ink-soft group-hover:text-ink">
              <Arrow direction="up-right" />
            </span>
          </article>
        </li>
      ))}
    </ul>
  );
}
