/**
 * Shape of a guided, one-question-at-a-time reflection exercise.
 * Any future tool with the same flow (e.g. Break the Pattern) can reuse
 * <GuidedReflection> by providing another config like this.
 */
export type ReflectionStep = {
  id: string;
  /** The question, shown as the field label. */
  prompt: string;
  /** Optional guidance shown under the question. */
  hint?: string;
  /** Short label used in the summary. */
  summaryLabel: string;
  placeholder?: string;
};

export type ReflectionConfig = {
  title: string;
  steps: ReflectionStep[];
};
