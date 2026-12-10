import type { Metadata } from "next";
import Link from "next/link";

import { EntryList } from "@/components/EntryList";
import { PageIntro, Section } from "@/components/ui";
import { entriesForTheme, themes } from "@/content/explore";

export const metadata: Metadata = {
  title: "Explore",
  description:
    "Articles, videos and research on sobriety, self-awareness, relationships and accountability.",
  alternates: { canonical: "/explore" },
};

export default function ExplorePage() {
  return (
    <>
      <PageIntro eyebrow="Explore" title="Understanding why we do what we do.">
        <p>
          Articles, videos and research, organized by theme. Each piece separates personal
          experience, interpretation and established findings, so you know which is which.
        </p>
      </PageIntro>

      <nav aria-label="Themes" className="mx-auto mt-6 mb-12 w-full max-w-5xl px-6 sm:px-8">
        <ul className="flex flex-wrap gap-2">
          {themes.map((theme) => (
            <li key={theme.id}>
              <Link
                href={`#${theme.id}`}
                className="inline-block rounded-full border border-rule px-3.5 py-1.5 text-[0.9375rem] transition-colors hover:border-sage hover:bg-sage-wash"
              >
                {theme.description.replace(/\.$/, "")}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {themes.map((theme) => {
        const items = entriesForTheme(theme.id);
        return (
          <Section key={theme.id} labelledBy={`${theme.id}-heading`} className="scroll-mt-6">
            <div id={theme.id} className="scroll-mt-6">
              <h2 id={`${theme.id}-heading`} className="text-[1.625rem] font-medium tracking-[-0.015em]">
                {theme.description}
              </h2>
              {items.length > 0 ? (
                <div className="mt-2">
                  <EntryList entries={items} />
                </div>
              ) : (
                <p className="mt-4 text-[1.0625rem] text-ink-faint">Nothing published here yet.</p>
              )}
            </div>
          </Section>
        );
      })}
    </>
  );
}
