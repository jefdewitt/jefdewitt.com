import { Fragment } from "react";

import type { ProfileLink } from "@/content/site";

import { Icon } from "./Icons";
import { newTabProps } from "./ui";

const textLinkClass =
  "underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-sage";

/**
 * A row of profile links: icon links first, then text-only links joined
 * with " · ". Links whose href is null are skipped.
 *
 * Icon links show the icon alone. Each is a 44px touch target with the same
 * 24px icon and stroke, named by aria-label, with a small tooltip on hover
 * and keyboard focus. The row is pulled left so the first icon lines up with
 * the text above it.
 */
export function ProfileLinks({ links, className = "" }: { links: ProfileLink[]; className?: string }) {
  const live = links.filter((l): l is ProfileLink & { href: string } => Boolean(l.href));
  const iconLinks = live.filter((l) => l.icon);
  const textLinks = live.filter((l) => !l.icon);

  if (live.length === 0) return null;

  return (
    <ul className={`-ml-2.5 flex flex-wrap items-center gap-x-1 gap-y-2 text-ink-soft ${className}`}>
      {iconLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            {...newTabProps(link.href)}
            aria-label={link.label}
            className="group relative inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-sage-wash/70 hover:text-sage focus-visible:bg-sage-wash/70 focus-visible:text-sage motion-reduce:transition-none"
          >
            <Icon name={link.icon!} className="size-6" />
            {/*
              Tooltip. Shown on hover only where hovering is possible, so a tap
              on a phone doesn't leave it stuck open, and on keyboard focus.
              Hidden from screen readers: the aria-label already names the link.
            */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs font-medium text-paper opacity-0 transition duration-150 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
            >
              {link.label}
            </span>
          </a>
        </li>
      ))}
      {textLinks.length > 0 && (
        <li className="px-2.5">
          {textLinks.map((link, i) => (
            <Fragment key={link.label}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              <a href={link.href} {...newTabProps(link.href)} className={textLinkClass}>
                {link.label}
              </a>
            </Fragment>
          ))}
        </li>
      )}
    </ul>
  );
}
