import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * Off-site web links and PDFs open in a new tab; mailto: and other on-site
 * links don't.
 */
export const newTabProps = (href: string) =>
  /^https?:\/\//.test(href) || /\.pdf(?:[?#]|$)/i.test(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

/** Page-width wrapper used by every section. */
export function Container({
  children,
  className = "",
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full px-6 sm:px-8 ${narrow ? "max-w-2xl" : "max-w-5xl"} ${className}`}
    >
      {children}
    </div>
  );
}

/** Small uppercase label above a heading. */
export function Eyebrow({ children, as: Tag = "p" }: { children: ReactNode; as?: "p" | "h2" }) {
  return (
    <Tag className="text-[0.8125rem] font-normal uppercase tracking-[0.06em] text-ink-faint">
      {children}
    </Tag>
  );
}

/** A section separated from the one above by a hairline rule. */
export function Section({
  children,
  labelledBy,
  className = "",
}: {
  children: ReactNode;
  labelledBy?: string;
  className?: string;
}) {
  return (
    <section aria-labelledby={labelledBy} className={`pb-12 sm:pb-14 ${className}`}>
      <Container>
        <div className="border-t border-rule pt-12 sm:pt-14">{children}</div>
      </Container>
    </section>
  );
}

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-[1.625rem] font-medium leading-tight tracking-[-0.015em] sm:text-[1.75rem]">
      {children}
    </h2>
  );
}

/** Top-of-page heading block for interior pages. */
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Container className="pt-10 pb-4 sm:pt-16">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className="mt-3 max-w-3xl text-[2.25rem] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[2.75rem]">
        {title}
      </h1>
      {children && (
        <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
          {children}
        </div>
      )}
    </Container>
  );
}

export function Arrow({ direction = "right" }: { direction?: "right" | "up-right" }) {
  return (
    <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
      {direction === "right" ? "→" : "↗"}
    </span>
  );
}

type LinkProps = ComponentProps<typeof Link>;

/** Primary call to action. */
export function ButtonLink({ children, className = "", ...props }: LinkProps) {
  return (
    <Link
      {...props}
      className={`group inline-flex min-h-12 items-center gap-2 rounded-md bg-forest px-[1.125rem] text-[1.0625rem] font-medium text-paper-raised transition-colors hover:bg-forest-hover ${className}`}
    >
      {children}
    </Link>
  );
}

/** Secondary text link with an arrow. */
export function ArrowLink({ children, className = "", ...props }: LinkProps) {
  return (
    <Link
      {...props}
      className={`group inline-flex items-center gap-1.5 font-medium underline decoration-transparent underline-offset-4 transition-colors hover:decoration-sage ${className}`}
    >
      {children} <Arrow />
    </Link>
  );
}

/** Small status label, e.g. "Draft" or "In development". */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-rule px-2.5 py-0.5 text-xs font-medium tracking-wide text-ink-faint">
      {children}
    </span>
  );
}
