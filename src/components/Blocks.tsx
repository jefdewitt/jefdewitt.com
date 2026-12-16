import type { Block, Perspective } from "@/content/explore";

import { YouTubeEmbed } from "./YouTubeEmbed";

const perspectiveLabel: Record<Perspective, string> = {
  experience: "Direct experience",
  interpretation: "Interpretation",
  research: "Research",
};

const perspectiveStyle: Record<Perspective, string> = {
  experience: "border-clay/60 bg-sand/60",
  interpretation: "border-sage bg-sage-wash/60",
  research: "border-forest bg-paper-raised",
};

/** Renders an entry's content blocks inside .prose-editorial. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-editorial">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return <p key={i}>{block.text}</p>;

          case "heading":
            return <h2 key={i}>{block.text}</h2>;

          case "list":
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );

          case "quote":
            return (
              <figure key={i} className="border-l-2 border-sage pl-5">
                <blockquote className="italic">{block.text}</blockquote>
                {block.cite && (
                  <figcaption className="mt-2 font-sans text-sm text-ink-faint">{block.cite}</figcaption>
                )}
              </figure>
            );

          case "perspective":
            return (
              <aside
                key={i}
                aria-label={perspectiveLabel[block.perspective]}
                className={`rounded-md border-l-[3px] px-5 py-4 ${perspectiveStyle[block.perspective]}`}
              >
                <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
                  {perspectiveLabel[block.perspective]}
                </p>
                {block.title &&
                  block.title.trim().toLowerCase() !== perspectiveLabel[block.perspective].toLowerCase() && (
                    <p className="mt-1 font-sans text-base font-medium">{block.title}</p>
                  )}
                <div className="mt-2">{block.text}</div>
              </aside>
            );

          case "video":
            return (
              <figure key={i}>
                <YouTubeEmbed id={block.youtubeId} title={block.title} />
                {block.caption && (
                  <figcaption className="mt-2 font-sans text-sm text-ink-faint">{block.caption}</figcaption>
                )}
              </figure>
            );

          case "source":
            return (
              <div key={i} className="border-t border-rule pt-4 font-sans text-[0.9375rem] leading-relaxed">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">Source</p>
                <p className="mt-1">
                  {block.url ? <a href={block.url}>{block.title}</a> : block.title}
                  {(block.authors || block.year) && (
                    <span className="text-ink-soft">
                      {" "}
                      ({[block.authors, block.year].filter(Boolean).join(", ")})
                    </span>
                  )}
                </p>
                {block.note && <p className="mt-1 text-ink-soft">{block.note}</p>}
              </div>
            );

          case "placeholder":
            return (
              <p
                key={i}
                className="rounded-md border border-dashed border-sand-edge px-4 py-3 font-sans text-[0.9375rem] text-ink-soft"
              >
                <span className="font-medium text-ink">Placeholder:</span> {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
