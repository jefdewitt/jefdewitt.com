import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Blocks } from "@/components/Blocks";
import { Container, Eyebrow, Tag } from "@/components/ui";
import { entries, getEntry, getTheme } from "@/content/explore";

export function generateStaticParams() {
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(props: PageProps<"/explore/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const entry = getEntry(slug);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.summary,
    alternates: { canonical: `/explore/${entry.slug}` },
    // Keep placeholder drafts out of search results until they're written.
    robots: entry.draft ? { index: false } : undefined,
    openGraph: {
      type: "article",
      title: entry.title,
      description: entry.summary,
      publishedTime: entry.published,
    },
  };
}

export default async function EntryPage(props: PageProps<"/explore/[slug]">) {
  const { slug } = await props.params;
  const entry = getEntry(slug);
  if (!entry) notFound();

  return (
    <article>
      <Container narrow className="pt-10 sm:pt-16">
        <Link
          href="/explore"
          className="text-[0.9375rem] text-ink-soft underline decoration-transparent underline-offset-4 hover:decoration-sage"
        >
          <span aria-hidden="true">←</span> Explore
        </Link>
        <div className="mt-8">
          <Eyebrow>
            {entry.format === "video" ? "Video · " : ""}
            {entry.themes.map((t) => getTheme(t).label).join(" / ")}
          </Eyebrow>
        </div>
        <h1 className="mt-3 text-[2.25rem] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[2.75rem]">
          {entry.title}
        </h1>
        <p className="mt-4 font-serif text-xl leading-relaxed text-ink-soft">{entry.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-faint">
          {entry.draft && <Tag>Draft</Tag>}
          {entry.published && (
            <time dateTime={entry.published}>
              {new Date(`${entry.published}T00:00:00`).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          )}
        </div>
      </Container>

      <Container narrow className="mt-10 border-t border-rule pt-10">
        <Blocks blocks={entry.blocks} />
      </Container>
    </article>
  );
}
