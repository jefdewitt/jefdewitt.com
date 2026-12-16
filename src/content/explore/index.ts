import { accountabilityIsntShame } from "./entries/accountability-isnt-shame";
import { makingSobrietyMeasurable } from "./entries/making-sobriety-measurable";
import { mentalHealthAndSelfAwareness } from "./entries/mental-health-and-self-awareness";
import type { Entry, ThemeId } from "./types";

export * from "./types";
export { themes, getTheme } from "./themes";

/**
 * All articles and videos. To publish something new, add a file under
 * ./entries and list it here. Order is newest first.
 */
export const entries: Entry[] = [
  mentalHealthAndSelfAwareness,
  accountabilityIsntShame,
  makingSobrietyMeasurable,
];

export function getEntry(slug: string): Entry | undefined {
  return entries.find((e) => e.slug === slug);
}

export const featuredEntries = entries.filter((e) => e.featured);

export function entriesForTheme(theme: ThemeId): Entry[] {
  return entries.filter((e) => e.themes.includes(theme));
}
