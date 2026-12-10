import type { ReflectionConfig } from "./reflection";

export const whatsMineToOwn: ReflectionConfig = {
  title: "What's Mine to Own?",
  steps: [
    {
      id: "interaction",
      prompt: "Describe a recent interaction that didn't go the way you wanted.",
      hint: "Stick to what happened, as if you were telling a friend. A few sentences is plenty.",
      summaryLabel: "What happened",
    },
    {
      id: "protecting",
      prompt: "What were you feeling, or trying to protect?",
      hint: "For example: feeling dismissed, wanting to be heard, protecting your sense of being capable or fair.",
      summaryLabel: "What I was feeling or protecting",
    },
    {
      id: "response",
      prompt: "How did you respond?",
      hint: "What did you say or do? Defensive responses often look like explaining, counter-attacking, shutting down or minimizing.",
      summaryLabel: "How I responded",
    },
    {
      id: "control",
      prompt: "What part of your response was within your control?",
      hint: "Focus on your own words and actions. Other people's choices, including any harmful behavior, belong to them.",
      summaryLabel: "What was within my control",
    },
    {
      id: "next-time",
      prompt: "What might you do differently next time?",
      hint: "Think small and specific: a pause, a question, a different first sentence.",
      summaryLabel: "What I might do differently",
    },
    {
      id: "repair",
      prompt: "Is there anything you'd like to acknowledge or repair?",
      hint: "This could be an apology, a follow-up conversation, or something to acknowledge to yourself. “Nothing right now” is a valid answer.",
      summaryLabel: "What I'd like to acknowledge or repair",
    },
  ],
};
