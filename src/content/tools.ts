import { site } from "./site";

/**
 * Tool registry. Every page that lists tools reads from here, so adding a
 * tool means adding one entry (and, for interactive tools, a route under
 * src/app/tools/).
 *
 * status:
 * - "available":   usable now; links to `href`.
 * - "external":    lives in its own application; links out when `href` is set.
 * - "in-progress": being built. Listed as in progress, never linked.
 */
export type ToolStatus = "available" | "external" | "in-progress";
export type ToolTone = "sage" | "sand";
export type ToolIllustration = "compass" | "letter";

export type Tool = {
  slug: string;
  title: string;
  summary: string;
  status: ToolStatus;
  href?: string | null;
  cta?: string;
  tone?: ToolTone;
  illustration?: ToolIllustration;
};

export const tools: Tool[] = [
  {
    slug: "whats-mine-to-own",
    title: "What's Mine to Own?",
    summary: "Practice accountability without getting lost in shame.",
    status: "available",
    href: "/tools/whats-mine-to-own",
    cta: "Start reflecting",
    tone: "sage",
    illustration: "compass",
  },
  {
    slug: "here-with-you",
    title: "Here With You",
    summary: "Find a little connection in the experiences of others.",
    status: "external",
    href: site.hereWithYouUrl,
    cta: "Visit Here With You",
    tone: "sand",
    illustration: "letter",
  },
  {
    slug: "break-the-pattern",
    title: "Break the Pattern",
    summary:
      "Identify a recurring behavior, what triggers and reinforces it, and what you might do instead.",
    status: "in-progress",
  },
  {
    slug: "progress-not-perfection",
    title: "Progress, Not Perfection",
    summary: "A behavior-change tracker built around percentages instead of streaks.",
    status: "in-progress",
  },
  {
    slug: "rethink-the-conversation",
    title: "Rethink the Conversation",
    summary:
      "Explore criticism, defensiveness, validation and repair attempts in real dialogue.",
    status: "in-progress",
  },
];

export const featuredTools = tools.filter((t) => t.illustration);
export const usableTools = tools.filter((t) => t.status !== "in-progress");
export const toolsInProgress = tools.filter((t) => t.status === "in-progress");

export function isLinked(tool: Tool): tool is Tool & { href: string } {
  return tool.status !== "in-progress" && Boolean(tool.href);
}
