import type { Metadata } from "next";

import { Blocks } from "@/components/Blocks";
import { ArrowLink, Container, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "Why this site exists: engineering, science and lived experience in service of human connection.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="An engineer curious about what makes us human.">
        <p>
          Exploring human behavior through software, artificial intelligence, research and lived
          experience.
        </p>
      </PageIntro>

      {/* Reserved for a future portrait or short video. Keep it modest in size. */}

      <Container narrow className="mt-10 border-t border-rule pt-10">
        <Blocks
          blocks={[
            {
              type: "paragraph",
              text: "This site is a small, independent lab for tools and ideas about understanding ourselves and each other. Nothing here is for sale. There's no coaching, no course and no newsletter funnel. It's just things I've built and learned that might help.",
            },
            { type: "heading", text: "Three ways of looking" },
            {
              type: "list",
              items: [
                <>
                  <strong>Engineering:</strong> building practical solutions to meaningful problems.
                </>,
                <>
                  <strong>Science:</strong> exploring the mechanisms behind human behavior and change.
                </>,
                <>
                  <strong>Lived experience:</strong> sharing what personal change actually looks like.
                </>,
              ],
            },
            { type: "heading", text: "Why I'm doing this" },
            {
              type: "placeholder",
              text: "Your story in your own words: what drew you to sobriety, mental health, relationship science and accountability, and why you build tools about them.",
            },
            { type: "heading", text: "What I'm not" },
            {
              type: "paragraph",
              text: "I'm not a therapist, a coach or someone who has it all figured out. I'm working on the same things many people are, and building what I wish I'd had.",
            },
          ]}
        />
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[1.0625rem]">
          <ArrowLink href="/tools">Try a tool</ArrowLink>
          <ArrowLink href="/work">Professional work &amp; background</ArrowLink>
        </div>
      </Container>
    </>
  );
}
