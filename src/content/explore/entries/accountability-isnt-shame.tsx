import Link from "next/link";

import type { Entry } from "../types";

// PLACEHOLDER: structure only. Replace the placeholder blocks with your own writing.
export const accountabilityIsntShame: Entry = {
  slug: "accountability-isnt-shame",
  title: "Accountability isn't shame.",
  summary:
    "Owning your part of a difficult moment is different from deciding you are the problem.",
  format: "article",
  themes: ["relationships", "accountability"],
  draft: true,
  featured: true,
  blocks: [
    {
      type: "placeholder",
      text: "This article hasn't been written yet. The outline below shows how the content blocks fit together.",
    },
    { type: "heading", text: "The difference" },
    {
      type: "placeholder",
      text: "Interpretation: how accountability (what I did and what I can change) differs from shame (what I am).",
    },
    {
      type: "perspective",
      perspective: "experience",
      title: "From my own experience",
      text: "Placeholder for a personal example, in your own words.",
    },
    { type: "heading", text: "What the research says" },
    {
      type: "placeholder",
      text: "Add verified sources using the “source” block. Each one needs a real title, authors, year and link.",
    },
    { type: "heading", text: "Try it" },
    {
      type: "paragraph",
      text: (
        <>
          <Link href="/tools/whats-mine-to-own">What&rsquo;s Mine to Own?</Link> walks you through
          one difficult interaction, one question at a time.
        </>
      ),
    },
  ],
};
