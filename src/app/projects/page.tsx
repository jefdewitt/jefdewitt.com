import type { Metadata } from "next";
import Link from "next/link";

import { Arrow, PageIntro, Section, Tag } from "@/components/ui";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Applied AI, research and independent software at the intersection of technology and human behavior.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro eyebrow="Projects" title="Building at the intersection.">
        <p>
          Applied AI, research and independent software, each an attempt to use technology in
          service of human connection.
        </p>
      </PageIntro>

      <Section labelledBy="projects-list" className="mt-10">
        <h2 id="projects-list" className="sr-only">
          All projects
        </h2>
        <ul className="divide-y divide-rule">
          {projects.map((project) => {
            const external = project.href?.startsWith("http");
            return (
              <li key={project.slug} className="grid gap-3 py-8 first:pt-0 md:grid-cols-[16rem_1fr] md:gap-10">
                <div>
                  <p className="text-sm text-ink-faint">{project.kind}</p>
                  <p className="mt-2">
                    <Tag>{project.status}</Tag>
                  </p>
                </div>
                <div>
                  <h3 className="text-[1.375rem] font-medium tracking-[-0.01em]">{project.title}</h3>
                  <p className="mt-2 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">
                    {project.summary}
                  </p>
                  {project.href && (
                    <Link
                      href={project.href}
                      className="group mt-4 inline-flex items-center gap-1.5 font-medium underline decoration-transparent underline-offset-4 hover:decoration-sage"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {project.linkLabel ?? "Learn more"} <Arrow direction={external ? "up-right" : "right"} />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
