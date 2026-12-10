import { Fragment } from "react";

import type { ProfileLink } from "@/content/site";

import { Icon } from "./Icons";
import { newTabProps } from "./ui";

const linkClass =
  "underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-sage";

/**
 * A row of profile links: icon links first, then text-only links joined
 * with " · ". Links whose href is null are skipped. With `labels` off,
 * icon links show the icon alone and keep the label as their accessible name.
 */
export function ProfileLinks({
  links,
  labels = false,
  className = "",
}: {
  links: ProfileLink[];
  labels?: boolean;
  className?: string;
}) {
  const live = links.filter((l): l is ProfileLink & { href: string } => Boolean(l.href));
  const iconLinks = live.filter((l) => l.icon);
  const textLinks = live.filter((l) => !l.icon);

  if (live.length === 0) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-3 text-ink-soft ${className}`}>
      {iconLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            {...newTabProps(link.href)}
            aria-label={labels ? undefined : link.label}
            title={labels ? undefined : link.label}
            className={`inline-flex items-center gap-2 text-ink ${linkClass}`}
          >
            <Icon name={link.icon!} className={labels ? "size-5" : "size-6"} />
            {labels && <span>{link.label}</span>}
          </a>
        </li>
      ))}
      {textLinks.length > 0 && (
        <li>
          {textLinks.map((link, i) => (
            <Fragment key={link.label}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              <a href={link.href} {...newTabProps(link.href)} className={linkClass}>
                {link.label}
              </a>
            </Fragment>
          ))}
        </li>
      )}
    </ul>
  );
}
