import Link from "next/link";

import { NavLinks } from "./NavLinks";
import { Container } from "./ui";

export function SiteHeader() {
  return (
    <header>
      <Container className="flex flex-col gap-2 pt-6 pb-2 sm:pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="inline-block py-1 text-[1.375rem] font-medium tracking-[-0.01em]">
            jef dewitt
          </Link>
          <p className="text-sm text-ink-faint">Technology / Behavior / Human connection</p>
        </div>
        <nav aria-label="Primary">
          <NavLinks />
        </nav>
      </Container>
    </header>
  );
}
