/**
 * Site-wide settings. Values marked PLACEHOLDER need real information
 * before launch. Leaving a value as `null` hides the related link instead
 * of showing a broken one.
 */
export const site = {
  name: "jef dewitt",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jefdewitt.com",
  description:
    "Small tools, ideas and projects at the intersection of technology, human behavior and human connection.",

  contact: {
    email: "hello@jefdewitt.com" as string | null,
    github: "https://github.com/jefdewitt" as string | null,
    linkedin: "https://www.linkedin.com/in/jefdewitt/" as string | null,
    resume: "/jef-dewitt-resume.pdf" as string | null,
    youtube: "https://www.youtube.com/@jefdewitt" as string | null,
    instagram: "https://www.instagram.com/buildthepositivity" as string | null,
    facebook: "https://www.facebook.com/buildthepositivity" as string | null,
    tiktok: "https://www.tiktok.com/@buildthepositivity" as string | null,
    threads: "https://www.threads.com/@buildthepositivity" as string | null,
  },

  // PLACEHOLDER: set when Here With You is live. Until then it is shown as
  // a future project and not linked.
  hereWithYouUrl: null as string | null,
};

export const nav = [
  { href: "/tools", label: "Tools" },
  { href: "/explore", label: "Explore" },
  { href: "/projects", label: "Projects" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
] as const;

export type IconName =
  | "terminal"
  | "brain"
  | "github"
  | "linkedin"
  | "resume"
  | "mail"
  | "youtube"
  | "instagram"
  | "facebook"
  | "tiktok"
  | "threads";

/**
 * A profile link. Links with an icon show as icon-only links with a tooltip;
 * links without one show as text joined with " · ".
 * A `null` href hides the link.
 */
export type ProfileLink = { label: string; href: string | null; icon?: IconName };

/**
 * The two sides of the site, shown above the footer on the home page and
 * as icon rows under "Elsewhere" in the footer. Listed in display order.
 */
export const profiles: {
  engineering: ProfileLink[];
  positivity: ProfileLink[];
} = {
  engineering: [
    { label: "GitHub", href: site.contact.github, icon: "github" },
    { label: "LinkedIn", href: site.contact.linkedin, icon: "linkedin" },
    { label: "Résumé", href: site.contact.resume, icon: "resume" },
    {
      label: "Email",
      href: site.contact.email && `mailto:${site.contact.email}`,
      icon: "mail",
    },
  ],
  positivity: [
    { label: "YouTube", href: site.contact.youtube, icon: "youtube" },
    { label: "Instagram", href: site.contact.instagram, icon: "instagram" },
    { label: "Facebook", href: site.contact.facebook, icon: "facebook" },
    { label: "TikTok", href: site.contact.tiktok, icon: "tiktok" },
    { label: "Threads", href: site.contact.threads, icon: "threads" },
  ],
};
