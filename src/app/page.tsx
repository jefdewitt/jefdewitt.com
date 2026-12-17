import Link from "next/link";

import { EntryList } from "@/components/EntryList";
import { TangledMind } from "@/components/TangledMind";
import { ToolCard } from "@/components/ToolCard";
import { TwoSides } from "@/components/TwoSides";
import { ArrowLink, ButtonLink, Container, Eyebrow, Section, SectionHeading, Tag } from "@/components/ui";
import { featuredEntries } from "@/content/explore";
import { projects } from "@/content/projects";
import { featuredTools } from "@/content/tools";

export default function HomePage() {
  // Projects other than the tools already usable on this site.
  const homeProjects = projects.filter(
    (p) => !featuredTools.some((t) => t.slug === p.slug && t.status === "available"),
  );

  return (
    <>
      {/* Hero: copy on the left, The Tangled Mind on the right (below on mobile). Roughly 55/45. */}
      <Container className="grid items-center gap-4 pt-12 pb-12 sm:pt-20 sm:pb-14 md:grid-cols-[11fr_9fr] md:gap-10">
        <div>
          <Eyebrow>Technology / Behavior / Human connection</Eyebrow>
          <h1 className="mt-4 max-w-4xl text-[2.25rem] font-medium leading-[1.1] tracking-[-0.025em] sm:text-[2.875rem]">
            Being human is a work in progress.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            Understand yourself. Change your patterns. Build more meaningful relationships.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/tools">
              Explore free tools <span aria-hidden="true">→</span>
            </ButtonLink>
            <Link
              href="/explore"
              className="py-3 text-[1.0625rem] font-medium underline decoration-transparent underline-offset-4 transition-colors hover:decoration-sage"
            >
              Explore the ideas
            </Link>
          </div>
        </div>
        <TangledMind className="mx-auto w-full max-w-md md:max-w-[520px]" />
      </Container>

      <Section labelledBy="tools-heading">
        <SectionHeading id="tools-heading">Small tools for difficult things.</SectionHeading>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </Section>

      <Section labelledBy="explore-heading">
        <div className="flex items-baseline justify-between gap-4">
          <SectionHeading id="explore-heading">Understanding why we do what we do.</SectionHeading>
          <ArrowLink href="/explore" className="shrink-0 text-ink-soft">
            All ideas
          </ArrowLink>
        </div>
        <div className="mt-4">
          <EntryList entries={featuredEntries} />
        </div>
      </Section>

      <Section labelledBy="projects-heading">
        <div className="flex items-baseline justify-between gap-4">
          <SectionHeading id="projects-heading">Building at the intersection.</SectionHeading>
          <ArrowLink href="/projects" className="shrink-0 text-ink-soft">
            All projects
          </ArrowLink>
        </div>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {homeProjects.map((project) => (
            <li key={project.slug}>
              <p className="text-sm text-ink-faint">{project.kind}</p>
              <h3 className="mt-1.5 text-xl font-medium tracking-[-0.01em]">{project.title}</h3>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink-soft">{project.summary}</p>
              <p className="mt-3">
                <Tag>{project.status}</Tag>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="about-heading">
        <Eyebrow>The person behind the projects</Eyebrow>
        <h2 id="about-heading" className="mt-4 text-[1.625rem] font-medium leading-tight tracking-[-0.015em] sm:text-[1.75rem]">
          An engineer curious about what makes us human.
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed">
          Exploring human behavior through software, artificial intelligence, research and direct
          experience.
        </p>
      </Section>

      <TwoSides />
    </>
  );
}
