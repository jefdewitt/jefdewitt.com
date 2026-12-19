import Link from "next/link";

import { NavLinks } from "./NavLinks";
import { Container } from "./ui";

export function SiteHeader() {
  return (
    <header>
      <Container className="flex flex-col gap-2 pt-6 pb-2 sm:pt-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <Link href="/" className="py-1 text-[1.375rem] font-medium tracking-[-0.01em]">
            jef dewitt
          </Link>
          {/* Hover, tap or keyboard focus swaps the mark for the tagline. Styles: globals.css. */}
          <button type="button" className="tagline-reveal">
            <span aria-hidden="true" className="tagline-reveal-mark">
              {"<"}
              <span className="tagline-reveal-cursor">/</span>
              {">"}
            </span>
            <span className="tagline-reveal-clip">
              <span className="tagline-reveal-text">
                Technology / Behavior / <span className="whitespace-nowrap">Human connection</span>
              </span>
            </span>
          </button>
        </div>
        <nav aria-label="Primary">
          <NavLinks />
        </nav>
      </Container>
    </header>
  );
}
