import { profiles, type IconName, type ProfileLink } from "@/content/site";

import { Icon } from "./Icons";
import { ProfileLinks } from "./ProfileLinks";
import { ArrowLink, Section } from "./ui";

const sides: {
  id: string;
  icon: IconName;
  title: string;
  summary: string;
  links: ProfileLink[];
  labels: boolean;
  more: { href: string; label: string };
}[] = [
  {
    id: "side-engineering",
    icon: "terminal",
    title: "Engineering & AI",
    summary: "Software engineering, machine learning, research and applied AI.",
    links: profiles.engineering,
    labels: true,
    more: { href: "/work", label: "Professional background" },
  },
  {
    id: "side-positivity",
    icon: "brain",
    title: "BuildThePositivity",
    summary: "Exploring recovery, mental health, relationships and personal change.",
    links: profiles.positivity,
    labels: false,
    more: { href: "/about", label: "More about me" },
  },
];

/** The two halves of the work, with their profile links. Sits above the footer. */
export function TwoSides() {
  return (
    <Section>
      <div className="grid gap-12 md:grid-cols-2 md:gap-10">
        {sides.map((side) => (
          <section key={side.id} aria-labelledby={side.id}>
            <Icon name={side.icon} className="size-8 text-forest" />
            <h2
              id={side.id}
              className="mt-6 text-[1.625rem] font-medium leading-tight tracking-[-0.015em] sm:text-[1.75rem]"
            >
              {side.title}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">{side.summary}</p>
            <ProfileLinks links={side.links} labels={side.labels} className="mt-6 text-[1.0625rem]" />
            <p className="mt-6 text-[1.0625rem]">
              <ArrowLink href={side.more.href} className="text-forest">
                {side.more.label}
              </ArrowLink>
            </p>
          </section>
        ))}
      </div>
    </Section>
  );
}
