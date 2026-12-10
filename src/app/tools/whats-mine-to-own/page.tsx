import type { Metadata } from "next";

import { GuidedReflection } from "@/components/GuidedReflection";
import { Container, PageIntro } from "@/components/ui";
import { whatsMineToOwn } from "@/tools/whats-mine-to-own";

export const metadata: Metadata = {
  title: "What's Mine to Own?",
  description:
    "A guided reflection for looking at a difficult interaction and practicing accountability without getting lost in shame.",
  alternates: { canonical: "/tools/whats-mine-to-own" },
};

export default function WhatsMineToOwnPage() {
  return (
    <>
      <PageIntro eyebrow="A guided reflection" title="What's Mine to Own?">
        <p>
          Look back at a difficult interaction, notice how you protected yourself, and separate
          what was yours from what wasn&rsquo;t. Accountability without the shame spiral.
        </p>
      </PageIntro>

      <Container className="pt-8">
        <div className="max-w-3xl">
          <GuidedReflection
            config={whatsMineToOwn}
            intro={
              <>
                <p>
                  You&rsquo;ll answer {whatsMineToOwn.steps.length} short questions, one at a time.
                  Skip anything that doesn&rsquo;t fit, go back whenever you like, and copy a
                  summary at the end.
                </p>
                <p>
                  <strong className="font-medium text-ink">Your answers stay private.</strong>{" "}
                  They&rsquo;re never sent anywhere or saved. They exist only in this browser tab
                  and are gone when you close it.
                </p>
                <p>
                  Owning your part doesn&rsquo;t mean owning everything. If someone treated you in
                  a harmful way, their behavior is theirs. This exercise is about the part that
                  was within your control.
                </p>
                <p className="text-[0.9375rem] text-ink-faint">
                  This is an educational reflection exercise, not a clinical assessment or a
                  substitute for professional support. If you&rsquo;re in crisis or not safe, call
                  or text 988 in the US, or contact your local emergency services.
                </p>
              </>
            }
          />
        </div>
      </Container>
    </>
  );
}
