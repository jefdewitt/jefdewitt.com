import type { Metadata } from "next";

import { Blocks } from "@/components/Blocks";
import { ArrowLink, Container, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "Why this site exists: engineering, science and direct experience in service of human connection.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="An engineer curious about what makes us human.">
        <p>
          Exploring human behavior through software, artificial intelligence, research and direct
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
                  <strong>Direct experience:</strong> sharing what personal change actually looks like.
                </>,
              ],
            },
            { type: "heading", text: "Why I'm doing this" },
            {
              type: "paragraph",
              text: "I got sober in 2016 after spending much of my adult life trying to get there. I thought sobriety would solve most of my problems. Turns out, I still had a whole lot to learn about myself, how to have healthy relationships, and how to be happy.",
            },
            {
              type: "paragraph",
              text: "I became fascinated with human behavior, particularly the ways in which we unknowingly work against our own needs. Why do we push away the people we want to be closer to? Why is it so hard to ask for what we need? And why do we continue to make choices that we know aren't good for us?",
            },
            {
              type: "paragraph",
              text: "Much of what I share here comes from years of therapy, reading, conversations with others, and getting things wrong in my own life. I'm not a mental health professional, nor do I aspire to be one. I'm a guy who's benefited tremendously from learning about this stuff and wants to share it.",
            },
            {
              type: "paragraph",
              text: "As a software engineer, I also get to explore these interests in a somewhat unique way. I enjoy building things, and I'd like to make some of the concepts and practices that have helped me more accessible to others. If something I've learned or built helps you better understand yourself or improve the quality of your relationships, then this is time well spent.",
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
