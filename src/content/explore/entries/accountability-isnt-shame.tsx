import Link from "next/link";

import type { Entry } from "../types";

export const accountabilityIsntShame: Entry = {
  slug: "accountability-isnt-shame",
  title: "Accountability isn't shame.",
  summary:
    "Owning your part of a difficult moment is different from deciding you are the problem.",
  format: "article",
  themes: ["relationships", "accountability"],
  draft: false,
  featured: true,
  blocks: [
    {"type": "paragraph", "text": "When you’ve made as many mistakes as I have, you get a lot of practice at apologizing. That doesn’t necessarily mean you get any better at it. For a long time, I thought the more sincerely I expressed how sorry I was, the better the apology. It took me a while to understand what was missing."},
    {"type": "paragraph", "text": "I was so uncomfortable with how I felt about myself after hurting someone that I didn’t always give enough consideration to how they felt. And sometimes that discomfort came out as defensiveness. I’d explain my intentions as though knowing I hadn’t meant to hurt someone would somehow unhurt them."},
    {"type": "heading", "text": "The difference"},
    {"type": "paragraph", "text": "There’s a distinction between having done something wrong and believing there’s something wrong with you. It sounds straightforward enough, but try making that distinction when someone you love is telling you how much you’ve hurt them."},
    {"type": "paragraph", "text": "When I can separate my behavior from my identity, I can actually look at my behavior. Was I dismissive? Did I get defensive? Did I communicate what I needed, or did I expect someone to figure it out based on how I was acting? Those are questions I can do something with."},
    {"type": "paragraph", "text": "Shame makes that process considerably harder. If admitting I was wrong means admitting I’m a bad person, of course I’m going to be tempted to defend myself. But now my partner has to contend with both the original hurt and my unwillingness to acknowledge it."},
    {"type": "perspective", "perspective": "experience", "text": "Before getting sober, I lied, manipulated people, and made promises I didn’t keep. It’s still uncomfortable to write those words because there’s a part of me that fears being forever seen as that person. But denying that part of my life would mean denying much of what I’ve learned from it."},
    {"type": "paragraph", "text": "Getting sober didn’t magically make me good at relationships, either. I had to learn how to apologize, how to communicate my needs, and how to sit with the discomfort of knowing I’d hurt someone without asking them to make me feel better about it. I’m still working on that last part."},
    {"type": "paragraph", "text": "What I’ve come to appreciate is that a good apology requires patience. I want the person apologizing to me to understand how they hurt me and to give some consideration to how they might avoid doing it again. I try to offer the same in return. And I have to accept that they may need more time than I’d like to give them."},
    {"type": "heading", "text": "A distinction worth making"},
    {"type": "paragraph", "text": "Brené Brown’s work on shame and guilt helped articulate this distinction: guilt concerns what we’ve done, while shame concerns who we believe we are. What I find useful about that idea is that it allows us to take responsibility without making self-condemnation a prerequisite for change."},
    {"type": "paragraph", "text": "Being compassionate toward yourself doesn’t mean letting yourself off the hook. Nor does accountability mean accepting responsibility for everything that goes wrong in a relationship. I’ve been guilty of that, too. You can acknowledge that you handled something poorly and still have a legitimate grievance with how someone treated you."},
    {"type": "heading", "text": "Try it"},
    {"type": "paragraph", "text": "Think about a recent interaction that didn’t go particularly well. Before deciding who was right or wrong, consider what you actually did, how it may have affected the other person, and what you’d like to do differently next time. You don’t have to resolve the entire disagreement to identify something you could improve."},
    {
      type: "paragraph",
      text: (
        <>
          <Link href="/tools/whats-mine-to-own">What&rsquo;s Mine to Own?</Link> walks you through
          one difficult interaction, one question at a time.
        </>
      ),
    },
  ],
};
