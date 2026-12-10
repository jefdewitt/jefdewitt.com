import type { Metadata } from "next";

import { newTabProps, PageIntro, Section, SectionHeading } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Professional software engineering experience, technical skills, résumé and GitHub.",
  alternates: { canonical: "/work" },
};

/*
 * PLACEHOLDER content. Replace each entry with real experience.
 * Do not publish invented roles, employers, dates or credentials.
 */
const experience = [
  {
    role: "Role title",
    org: "Organization",
    dates: "Years",
    summary: "Placeholder: one or two sentences on what you built and the impact it had.",
  },
  {
    role: "Role title",
    org: "Organization",
    dates: "Years",
    summary: "Placeholder: one or two sentences on what you built and the impact it had.",
  },
];

const skills: { group: string; items: string[] }[] = [
  { group: "Placeholder: Languages", items: ["Add your languages"] },
  { group: "Placeholder: Frameworks & platforms", items: ["Add your frameworks"] },
  { group: "Placeholder: AI & research", items: ["Add your AI and research skills"] },
];

export default function WorkPage() {
  const { resume, github, linkedin, email } = site.contact;
  const links = [
    resume && { href: resume, label: "Résumé (PDF)" },
    github && { href: github, label: "GitHub" },
    linkedin && { href: linkedin, label: "LinkedIn" },
    email && { href: `mailto:${email}`, label: "Email" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <>
      <PageIntro eyebrow="Work" title="Software engineer.">
        <p>
          Professional experience, technical skills and links.{" "}
          <span className="text-ink-faint">(Placeholder introduction, to be written.)</span>
        </p>
        {links.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[1.0625rem] text-ink">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...newTabProps(l.href)}
                  className="font-medium underline decoration-sage underline-offset-4 hover:decoration-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-[1.0625rem] text-ink-faint">Résumé, GitHub and contact links coming soon.</p>
        )}
      </PageIntro>

      <Section labelledBy="experience-heading" className="mt-10">
        <SectionHeading id="experience-heading">Experience</SectionHeading>
        <ul className="mt-6 divide-y divide-rule">
          {experience.map((job, i) => (
            <li key={i} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr] md:gap-10">
              <p className="text-ink-faint">{job.dates}</p>
              <div>
                <h3 className="text-lg font-medium">
                  {job.role} <span className="font-normal text-ink-soft">· {job.org}</span>
                </h3>
                <p className="mt-1.5 text-[1.0625rem] leading-relaxed text-ink-soft">{job.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="skills-heading">
        <SectionHeading id="skills-heading">Skills</SectionHeading>
        <dl className="mt-6 grid gap-6 md:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="font-medium">{s.group}</dt>
              <dd className="mt-1.5 text-[1.0625rem] text-ink-soft">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
