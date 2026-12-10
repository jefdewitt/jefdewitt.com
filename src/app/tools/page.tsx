import type { Metadata } from "next";

import { ToolCard } from "@/components/ToolCard";
import { PageIntro, Section, SectionHeading } from "@/components/ui";
import { toolsInProgress, usableTools } from "@/content/tools";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Free, small interactive tools for reflection and behavior change. No sign-up, no email, nothing stored.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <>
      <PageIntro eyebrow="Tools" title="Small tools for difficult things.">
        <p>
          Free, short, and private. No account, no email address, and nothing you type is stored
          or sent anywhere.
        </p>
      </PageIntro>

      <Section labelledBy="available-heading" className="mt-10">
        <h2 id="available-heading" className="sr-only">
          Available tools
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {usableTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </Section>

      {toolsInProgress.length > 0 && (
        <Section labelledBy="workbench-heading">
          <SectionHeading id="workbench-heading">On the workbench.</SectionHeading>
          <p className="mt-3 max-w-2xl text-[1.0625rem] text-ink-soft">
            Tools in development. They&rsquo;ll appear above when they&rsquo;re ready to use.
          </p>
          <ul className="mt-6 divide-y divide-rule">
            {toolsInProgress.map((tool) => (
              <li key={tool.slug} className="grid gap-1 py-5 sm:grid-cols-[16rem_1fr] sm:gap-6">
                <h3 className="text-lg font-medium">{tool.title}</h3>
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">{tool.summary}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
