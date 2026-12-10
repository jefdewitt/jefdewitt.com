import Link from "next/link";

import { isLinked, type Tool } from "@/content/tools";

import { CompassIllustration, LetterIllustration } from "./Illustrations";
import { Arrow } from "./ui";

const toneClasses = {
  sage: "bg-sage-wash",
  sand: "bg-sand",
} as const;

function statusNote(tool: Tool) {
  if (tool.status === "external" && !tool.href) return "Future featured project";
  if (tool.status === "in-progress") return "In development";
  return null;
}

/**
 * Large illustrated card for featured tools. The whole card is clickable
 * when the tool is available; otherwise it shows a status note.
 */
export function ToolCard({ tool, headingLevel = "h3" }: { tool: Tool; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const linked = isLinked(tool);
  const external = linked && tool.href.startsWith("http");
  const note = statusNote(tool);

  return (
    <article
      className={`group relative flex flex-col rounded-card p-6 sm:p-7 ${toneClasses[tool.tone ?? "sage"]} ${
        linked ? "transition-shadow focus-within:shadow-[0_0_0_2px_var(--color-forest)] hover:shadow-[0_1px_0_0_var(--color-rule),0_8px_24px_-12px_rgb(38_35_31/0.25)]" : ""
      }`}
    >
      <div className="flex aspect-[5/3] items-center justify-center py-2">
        {tool.illustration === "compass" && <CompassIllustration className="h-full max-h-56 w-auto" />}
        {tool.illustration === "letter" && <LetterIllustration className="h-full max-h-56 w-auto" />}
      </div>

      <Heading className="mt-6 text-xl font-medium tracking-[-0.01em]">{tool.title}</Heading>
      <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-soft">{tool.summary}</p>

      <div className="mt-auto pt-5">
        {linked ? (
          <Link
            href={tool.href}
            className="inline-flex items-center gap-1.5 font-medium after:absolute after:inset-0 after:rounded-card focus-visible:outline-none"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {tool.cta ?? "Open"} <Arrow direction={external ? "up-right" : "right"} />
            {external && <span className="sr-only">(opens in a new tab)</span>}
          </Link>
        ) : (
          note && <p className="text-[1.0625rem] text-ink-faint">{note}</p>
        )}
      </div>
    </article>
  );
}
