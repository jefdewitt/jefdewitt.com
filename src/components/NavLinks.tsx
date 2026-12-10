"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { nav } from "@/content/site";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex flex-wrap items-center gap-y-1 text-[0.9375rem] sm:text-base">
      {nav.map((item, i) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href} className="flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="px-1.5 text-ink-faint">
                ·
              </span>
            )}
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`py-2 underline-offset-[6px] transition-colors hover:underline hover:decoration-sage ${
                active ? "underline decoration-forest decoration-1" : ""
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
