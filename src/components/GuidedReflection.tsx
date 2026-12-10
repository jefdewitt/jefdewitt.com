"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import type { ReflectionConfig } from "@/tools/reflection";

type Phase = { kind: "intro" } | { kind: "step"; index: number } | { kind: "summary" };

/**
 * A guided reflection, one question at a time.
 *
 * Privacy: answers live only in React state in this browser tab. Nothing
 * is sent anywhere or written to storage, and everything is gone when the
 * tab closes or the visitor starts over.
 */
export function GuidedReflection({ config, intro }: { config: ReflectionConfig; intro: ReactNode }) {
  const { steps } = config;
  const [phase, setPhase] = useState<Phase>({ kind: "intro" });
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [returnToSummary, setReturnToSummary] = useState(false);
  const [status, setStatus] = useState("");

  const headingRef = useRef<HTMLHeadingElement>(null);
  const isFirstRender = useRef(true);
  const fieldId = useId();
  const hintId = useId();

  // Move focus to the new heading whenever the view changes, so keyboard
  // and screen reader users land at the start of the new content.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [phase]);

  const hasAnswers = Object.values(answers).some((a) => a.trim().length > 0);

  function goToStep(index: number) {
    setStatus("");
    setPhase({ kind: "step", index });
  }

  function next(index: number) {
    if (returnToSummary || index === steps.length - 1) {
      setReturnToSummary(false);
      setPhase({ kind: "summary" });
    } else {
      goToStep(index + 1);
    }
  }

  function back(index: number) {
    if (index === 0) setPhase({ kind: "intro" });
    else goToStep(index - 1);
  }

  function restart() {
    if (hasAnswers && !window.confirm("Start over? Your answers will be cleared.")) return;
    setAnswers({});
    setReturnToSummary(false);
    setStatus("");
    setPhase({ kind: "intro" });
  }

  function editFromSummary(index: number) {
    setReturnToSummary(true);
    goToStep(index);
  }

  function summaryText() {
    const lines = [config.title, ""];
    steps.forEach((step, i) => {
      lines.push(`${i + 1}. ${step.prompt}`);
      lines.push(answers[step.id]?.trim() || "(skipped)");
      lines.push("");
    });
    return lines.join("\n").trim();
  }

  async function copy() {
    const text = summaryText();
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied to your clipboard.");
    } catch {
      // Fallback for browsers or contexts without the async clipboard API.
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      setStatus(ok ? "Copied to your clipboard." : "Couldn't copy automatically. Select the text and copy it instead.");
    }
  }

  const headingClass =
    "text-[1.625rem] font-medium leading-tight tracking-[-0.015em] outline-none sm:text-[1.875rem]";

  // ---------------------------------------------------------------- intro
  if (phase.kind === "intro") {
    return (
      <div className="rounded-card bg-sage-wash p-6 sm:p-10">
        <h2 ref={headingRef} tabIndex={-1} className={headingClass}>
          Before you begin
        </h2>
        <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft">{intro}</div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => goToStep(0)}
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-forest px-5 text-[1.0625rem] font-medium text-paper-raised transition-colors hover:bg-forest-hover"
          >
            {hasAnswers ? "Continue" : "Begin"} <span aria-hidden="true">→</span>
          </button>
          <p className="text-sm text-ink-faint">
            {steps.length} questions · skip any of them
          </p>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------- summary
  if (phase.kind === "summary") {
    return (
      <div className="rounded-card bg-paper-raised p-6 ring-1 ring-rule sm:p-10">
        <p className="text-sm text-ink-faint">Your reflection</p>
        <h2 ref={headingRef} tabIndex={-1} className={`mt-1 ${headingClass}`}>
          Here&rsquo;s what you noticed.
        </h2>

        <dl className="mt-8 divide-y divide-rule border-y border-rule">
          {steps.map((step, i) => {
            const answer = answers[step.id]?.trim();
            return (
              <div key={step.id} className="grid gap-2 py-5 sm:grid-cols-[14rem_1fr_auto] sm:gap-6">
                <dt className="text-[0.9375rem] font-medium">{step.summaryLabel}</dt>
                <dd className={`whitespace-pre-wrap font-serif text-lg leading-relaxed ${answer ? "" : "italic text-ink-faint"}`}>
                  {answer || "Skipped"}
                </dd>
                <dd>
                  <button
                    type="button"
                    onClick={() => editFromSummary(i)}
                    className="text-sm text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-sage"
                  >
                    Edit<span className="sr-only">: {step.summaryLabel}</span>
                  </button>
                </dd>
              </div>
            );
          })}
        </dl>

        <p className="mt-6 font-serif text-lg leading-relaxed text-ink-soft">
          Noticing your part is the work. You don&rsquo;t have to get it right every time to keep
          getting better.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={copy}
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-forest px-5 text-[1.0625rem] font-medium text-paper-raised transition-colors hover:bg-forest-hover"
          >
            Copy my reflection
          </button>
          <button
            type="button"
            onClick={restart}
            className="min-h-12 px-2 text-[1.0625rem] font-medium underline decoration-transparent underline-offset-4 hover:decoration-sage"
          >
            Start over
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-3 min-h-6 text-sm text-forest">
          {status}
        </p>
        <p className="mt-2 text-sm text-ink-faint">
          Nothing is saved. Copy your reflection if you&rsquo;d like to keep it; it disappears when you
          close this tab.
        </p>
      </div>
    );
  }

  // ----------------------------------------------------------------- step
  const index = phase.index;
  const step = steps[index];
  const value = answers[step.id] ?? "";
  const progress = ((index + 1) / steps.length) * 100;
  const isLast = index === steps.length - 1;
  const nextLabel = returnToSummary ? "Back to summary" : isLast ? "See my reflection" : "Next";

  return (
    <div className="rounded-card bg-paper-raised p-6 ring-1 ring-rule sm:p-10">
      <div>
        <p className="text-sm text-ink-faint">
          Question {index + 1} of {steps.length}
        </p>
        <div
          aria-hidden="true"
          className="mt-2 h-1 w-full overflow-hidden rounded-full bg-sage-wash"
        >
          <div className="h-full rounded-full bg-sage transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <form
        className="mt-8"
        onSubmit={(e) => {
          e.preventDefault();
          next(index);
        }}
      >
        <h2 ref={headingRef} tabIndex={-1} className={headingClass}>
          <label htmlFor={fieldId}>{step.prompt}</label>
        </h2>
        {step.hint && (
          <p id={hintId} className="mt-3 text-[1.0625rem] leading-relaxed text-ink-soft">
            {step.hint}
          </p>
        )}

        <textarea
          id={fieldId}
          aria-describedby={step.hint ? hintId : undefined}
          value={value}
          onChange={(e) => setAnswers((prev) => ({ ...prev, [step.id]: e.target.value }))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              next(index);
            }
          }}
          rows={6}
          placeholder={step.placeholder ?? "Write as much or as little as you like."}
          className="mt-6 block w-full resize-y rounded-md border border-rule bg-paper px-4 py-3 font-serif text-lg leading-relaxed text-ink placeholder:text-ink-faint/80 focus:border-forest focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => back(index)}
            className="min-h-12 px-1 text-[1.0625rem] font-medium underline decoration-transparent underline-offset-4 hover:decoration-sage"
          >
            <span aria-hidden="true">←</span> Back
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {!value.trim() && (
              <button
                type="button"
                onClick={() => next(index)}
                className="min-h-12 px-3 text-[1.0625rem] text-ink-soft underline decoration-transparent underline-offset-4 hover:text-ink hover:decoration-sage"
              >
                Skip
              </button>
            )}
            <button
              type="submit"
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-forest px-5 text-[1.0625rem] font-medium text-paper-raised transition-colors hover:bg-forest-hover"
            >
              {nextLabel} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </form>

      <div className="mt-8 border-t border-rule pt-4">
        <button
          type="button"
          onClick={restart}
          className="text-sm text-ink-faint underline decoration-transparent underline-offset-4 hover:text-ink hover:decoration-sage"
        >
          Start over
        </button>
      </div>
    </div>
  );
}
