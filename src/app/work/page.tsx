import type { Metadata } from "next";

import { newTabProps, PageIntro, Section, SectionHeading } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Professional software engineering experience, technical skills, résumé and GitHub.",
  alternates: { canonical: "/work" },
};

const experience = [
  {
    role: "Graduate Research Engineer",
    org: "University of Texas at Austin",
    dates: "2024 – Present",
    summary:
      "Building and evaluating LLM applications for healthcare research, with a focus on retrieval-augmented generation (RAG) and therapeutic writing interventions for PTSD. Published research at NeurIPS 2025 exploring responsible applications of AI in healthcare.",
  },
  {
    role: "Lead Software Engineer",
    org: "Ardent MC",
    dates: "2022 – Present",
    summary:
      "Leading the design and development of cloud-native applications supporting federal programs. Reduced frontend build times by 60% and AWS infrastructure costs by 30% while overseeing technical delivery and working across teams.",
  },
  {
    role: "Full Stack Developer",
    org: "Nelnet",
    dates: "2022",
    summary:
      "Built scalable Node.js APIs and frontend applications using TypeScript. Worked across teams to deliver well-tested, maintainable software.",
  },
  {
    role: "Full Stack Developer",
    org: "M9 Solutions",
    dates: "2021 – 2022",
    summary:
      "Developed applications supporting large-scale package tracking, statistical reporting, and geospatial data visualization. Modernized existing AngularJS applications and Java Spring APIs.",
  },
  {
    role: "Software Engineer",
    org: "TwinSpires",
    dates: "2017 – 2021",
    summary:
      "Modernized legacy applications, engineered an AWS cloud migration, and improved payment and wagering systems ahead of the Kentucky Derby. Contributed to frontend improvements associated with 40% year-over-year revenue growth.",
  },
  {
    role: "Frontend Developer",
    org: "CBS Interactive",
    dates: "2017",
    summary:
      "Improved application performance and usability for a platform serving more than 460,000 monthly visitors.",
  },
  {
    role: "Junior Web Developer",
    org: "DBS Interactive",
    dates: "2015 – 2017",
    summary:
      "Built responsive websites, hybrid mobile applications, and custom CMS solutions for more than 15 clients across a variety of industries.",
  },
];

const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: [
      "TypeScript",
      "JavaScript",
      "Python",
      "SQL",
      "Java",
      "PHP",
    ],
  },
  {
    group: "Application development",
    items: [
      "Angular",
      "React",
      "Node.js",
      "Spring",
      "Oracle",
      "MySQL",
      "ArcGIS",
      "Jest",
      "Cypress",
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      "AWS",
      "EC2",
      "Docker",
      "Jenkins",
      "GitLab CI/CD",
      "Cloud-native architecture",
      "Distributed systems",
    ],
  },
  {
    group: "AI & research",
    items: [
      "Machine learning",
      "Deep learning",
      "Natural language processing",
      "Large language models",
      "Retrieval-augmented generation",
      "Agentic programming",
      "LLM evaluation",
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "LangChain",
      "FAISS",
      "Healthcare AI",
    ],
  },
  {
    group: "Technical leadership",
    items: [
      "Solution architecture",
      "Technical planning",
      "Agile development",
      "Cross-functional collaboration",
      "Performance optimization",
      "Technical debt reduction",
    ],
  },
];

const education = [
  {
    degree: "M.S. in Artificial Intelligence",
    org: "University of Texas at Austin",
    dates: "2024 – Present",
    summary:
      "Graduate studies in machine learning, deep learning, natural language processing, and large language models, with research in healthcare AI and human behavior.",
    distinction: "3.9 GPA",
  },
  {
    degree: "B.S. in Computer Science",
    org: "Southern New Hampshire University",
    dates: "2019 – 2021",
    summary:
      "Undergraduate studies in data structures and algorithms, distributed systems, cloud computing, and mathematics.",
    distinction: "Summa Cum Laude",
  },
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
          I’ve made a career out of solving problems with technology. My master’s in artificial intelligence has given me an opportunity to explore interests in human behavior and connection through a different lens. There’s a lot of overlap between my professional and personal interests these days, and I’m enjoying exploring where that takes me.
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

      <Section labelledBy="education-heading">
        <SectionHeading id="education-heading">Education</SectionHeading>
        <ul className="mt-6 divide-y divide-rule">
          {education.map((school, i) => (
            <li key={i} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr] md:gap-10">
              <p className="text-ink-faint">{school.dates}</p>
              <div>
                <h3 className="text-lg font-medium">
                  {school.degree} <span className="font-normal text-ink-soft">· {school.org}</span>
                </h3>
                {school.distinction && <p className="mt-1 text-[0.9375rem] text-ink-faint">{school.distinction}</p>}
                {school.summary && (
                  <p className="mt-1.5 text-[1.0625rem] leading-relaxed text-ink-soft">{school.summary}</p>
                )}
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
