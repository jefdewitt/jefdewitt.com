import type { ReactNode } from "react";

export type ThemeId = "sobriety" | "mental-health" | "relationships" | "accountability";

export type Theme = {
  id: ThemeId;
  label: string;
  description: string;
};

/**
 * How a passage knows what it knows. Used to keep personal experience,
 * interpretation and established findings visibly separate.
 */
export type Perspective = "experience" | "interpretation" | "research";

export type Block =
  | { type: "paragraph"; text: ReactNode }
  | { type: "heading"; text: string }
  | { type: "list"; items: ReactNode[] }
  | { type: "quote"; text: ReactNode; cite?: string }
  /** A passage labelled by perspective, e.g. a personal story or a summary of a study. */
  | { type: "perspective"; perspective: Perspective; title?: string; text: ReactNode }
  | { type: "video"; youtubeId: string; title: string; caption?: ReactNode }
  /** A real, verifiable source. Never add a citation that hasn't been checked. */
  | { type: "source"; title: string; authors?: string; year?: number; url?: string; note?: ReactNode }
  /** Marks content that still needs to be written. */
  | { type: "placeholder"; text: ReactNode };

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  format: "article" | "video";
  themes: ThemeId[];
  /** ISO date, e.g. "2027-01-15". Omit until published. */
  published?: string;
  /** True while the entry is still a placeholder. Shown as "Draft" everywhere it is listed. */
  draft?: boolean;
  /** Show on the homepage. */
  featured?: boolean;
  blocks: Block[];
};
