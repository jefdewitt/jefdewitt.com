import { site } from "./site";

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  status: string;
  href?: string | null;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "here-with-you",
    title: "Here With You",
    kind: "Independent software",
    summary:
      "Anonymous, supportive notes from people who've been through similar life challenges. Words from people who've been where you are.",
    status: "In development",
    href: site.hereWithYouUrl,
    linkLabel: "Visit Here With You",
  },
  {
    slug: "behavior-classifier",
    title: "Behavior Classifier",
    kind: "Applied AI · Graduate NLP research",
    summary:
      "A series of proofs of concept for classifying what a conversational turn is doing between people (criticism, defensiveness, validation and repair), not just whether its tone is positive or negative.",
    status: "Research in progress",
  },
  {
    slug: "whats-mine-to-own",
    title: "What's Mine to Own?",
    kind: "Interactive tool",
    summary:
      "A guided reflection for examining a difficult interaction without sliding into shame. It runs entirely in your browser.",
    status: "Available",
    href: "/tools/whats-mine-to-own",
    linkLabel: "Try it",
  },
];
