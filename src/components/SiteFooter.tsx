import { cacheLife } from "next/cache";
import Link from "next/link";

import { nav, profiles } from "@/content/site";

import { ProfileLinks } from "./ProfileLinks";
import { Container } from "./ui";

/** Cached so reading the clock doesn't block prerendering. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-rule bg-paper-raised/60">
      <Container className="grid gap-10 pt-12 pb-10 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-medium">jef dewitt</p>
          <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">
            Technology, behavior and human connection.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-medium text-ink-faint">Site</h2>
          <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline hover:decoration-sage underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-medium text-ink-faint">Elsewhere</h2>
          <div className="mt-4 space-y-4 text-[0.9375rem]">
            <ProfileLinks links={profiles.engineering} />
            <ProfileLinks links={profiles.positivity} />
          </div>
        </div>
      </Container>

      <Container className="pb-10">
        <div className="border-t border-rule pt-8 text-[0.9375rem] text-ink-soft">
          <p>Nothing here is therapy, medical advice or a clinical assessment.</p>
          <p className="mt-4">
            © <CurrentYear /> Jef DeWitt
          </p>
        </div>
      </Container>
    </footer>
  );
}
