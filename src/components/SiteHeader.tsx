import Link from "next/link";

import { NavLinks } from "./NavLinks";
import { Container } from "./ui";

export function SiteHeader() {
  return (
    <header>
      <Container className="flex flex-col gap-2 pt-6 pb-2 sm:flex-row sm:items-center sm:justify-between sm:pt-8">
        <Link href="/" className="py-1 text-[1.375rem] font-medium tracking-[-0.01em]">
          jef dewitt
        </Link>
        <nav aria-label="Primary">
          <NavLinks />
        </nav>
      </Container>
    </header>
  );
}
